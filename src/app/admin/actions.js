
"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const ALLOWED_SECTIONS = [
  "profile",
  "skills",
  "projects",
  "education",
  "experience",
  "certificates",
  "achievements",
  "learning",
  "social_links",
];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

function getText(formData, key) {
  return String(formData.get(key) || "").trim();
}

function getSafeUrl(value) {
  if (!value) return "";

  try {
    const url = new URL(value);

    if (!["https:", "http:"].includes(url.protocol)) {
      return "";
    }

    return url.toString();
  } catch {
    return "";
  }
}

async function requireAdmin() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (error || !userId) {
    redirect("/admin?error=login-required");
  }

  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (adminError || !admin) {
    await supabase.auth.signOut();
    redirect("/admin?error=not-authorized");
  }

  return supabase;
}

async function getProfileRecord(supabase) {
  const { data, error } = await supabase
    .from("portfolio_content")
    .select("*")
    .eq("section", "profile")
    .order("sort_order", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Profile fetch failed:", error.message);
    redirect("/admin?error=profile-fetch-failed");
  }

  return data;
}

function revalidatePortfolioPages() {
  revalidatePath("/", "page");
  revalidatePath("/admin", "page");
}

async function removeUploadedFile(supabase, filePath) {
  const { error } = await supabase.storage
    .from("portfolio-images")
    .remove([filePath]);

  if (error) {
    console.error("Storage cleanup failed:", error.message);
  }
}

export async function loginAction(formData) {
  const supabase = await createClient();

  const email = getText(formData, "email");
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    redirect("/admin?error=invalid-login");
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    redirect("/admin?error=invalid-login");
  }

  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (adminError || !admin) {
    await supabase.auth.signOut();
    redirect("/admin?error=not-authorized");
  }

  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  revalidatePortfolioPages();

  redirect("/admin");
}

export async function saveContentAction(formData) {
  const supabase = await requireAdmin();

  const id = getText(formData, "id");
  const section = getText(formData, "section");
  const title = getText(formData, "title");

  if (!ALLOWED_SECTIONS.includes(section) || !title) {
    redirect("/admin?error=invalid-content");
  }

  let existingRecord = null;

  if (id) {
    const { data, error } = await supabase
      .from("portfolio_content")
      .select("id, section, content")
      .eq("id", id)
      .maybeSingle();

    if (error || !data) {
      redirect("/admin?error=invalid-content");
    }

    existingRecord = data;

    // Existing profile record cannot be moved to another section.
    if (existingRecord.section === "profile" && section !== "profile") {
      redirect("/admin?error=invalid-content");
    }

    // Other records cannot be converted into profile records.
    if (existingRecord.section !== "profile" && section === "profile") {
      redirect("/admin?error=invalid-content");
    }
  }

  const technologies = getText(formData, "technologies")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const rawWebsiteUrl = getText(formData, "website_url");
  const websiteUrl = getSafeUrl(rawWebsiteUrl);

  if (rawWebsiteUrl && !websiteUrl) {
    redirect("/admin?error=invalid-content");
  }

  const content = {
    ...(existingRecord?.content || {}),
    description: getText(formData, "description"),
    about: getText(formData, "about"),
    about_more: getText(formData, "about_more"),
    category: getText(formData, "category"),
    level: getText(formData, "level"),
    interests: getText(formData, "interests"),
    education: getText(formData, "education"),
    learning: getText(formData, "learning"),
    goal: getText(formData, "goal"),
    technologies,
    website_url: websiteUrl,
    date: getText(formData, "date"),
    issuer: getText(formData, "issuer"),
  };

  const sortOrder = Number(getText(formData, "sort_order") || 0);

  if (!Number.isFinite(sortOrder)) {
    redirect("/admin?error=invalid-content");
  }

  const record = {
    section,
    title,
    content,
    sort_order: sortOrder,
    is_published: getText(formData, "is_published") === "true",
    updated_at: new Date().toISOString(),
  };

  let result;

  if (id) {
    result = await supabase
      .from("portfolio_content")
      .update(record)
      .eq("id", id);
  } else {
    result = await supabase
      .from("portfolio_content")
      .insert(record);
  }

  if (result.error) {
    console.error("Content save failed:", result.error.message);
    redirect("/admin?error=save-failed");
  }

  revalidatePortfolioPages();

  redirect("/admin?saved=true");
}

export async function saveProfilePictureAction(formData) {
  const supabase = await requireAdmin();

  const image = formData.get("image");

  if (
    !image ||
    typeof image !== "object" ||
    typeof image.size !== "number" ||
    image.size === 0 ||
    image.size > MAX_IMAGE_SIZE ||
    !ALLOWED_IMAGE_TYPES[image.type]
  ) {
    redirect("/admin?error=invalid-image");
  }

  const extension = ALLOWED_IMAGE_TYPES[image.type];
  const filePath = `profile/${crypto.randomUUID()}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from("portfolio-images")
    .upload(filePath, image, {
      contentType: image.type,
      upsert: false,
    });

  if (uploadError) {
    console.error("Profile picture upload failed:", uploadError.message);
    redirect("/admin?error=upload-failed");
  }

  const { data: imageData } = supabase.storage
    .from("portfolio-images")
    .getPublicUrl(filePath);

  const profile = await getProfileRecord(supabase);

  const updatedContent = {
    ...(profile?.content || {}),
    image_url: imageData.publicUrl,
  };

  let result;

  if (profile) {
    result = await supabase
      .from("portfolio_content")
      .update({
        content: updatedContent,
        updated_at: new Date().toISOString(),
      })
      .eq("id", profile.id);
  } else {
    result = await supabase
      .from("portfolio_content")
      .insert({
        section: "profile",
        title: "Rajan Singh Rajput",
        content: updatedContent,
        sort_order: 0,
        is_published: true,
        updated_at: new Date().toISOString(),
      });
  }

  if (result.error) {
    console.error("Profile picture save failed:", result.error.message);

    await removeUploadedFile(supabase, filePath);

    redirect("/admin?error=save-failed");
  }

  revalidatePortfolioPages();

  redirect("/admin?picture-saved=true");
}

export async function removeProfilePictureAction() {
  const supabase = await requireAdmin();

  const profile = await getProfileRecord(supabase);

  if (!profile) {
    redirect("/admin?error=profile-not-found");
  }

  const updatedContent = {
    ...(profile.content || {}),
    image_url: "",
  };

  const { error } = await supabase
    .from("portfolio_content")
    .update({
      content: updatedContent,
      updated_at: new Date().toISOString(),
    })
    .eq("id", profile.id);

  if (error) {
    console.error("Profile picture removal failed:", error.message);
    redirect("/admin?error=save-failed");
  }

  revalidatePortfolioPages();

  redirect("/admin?picture-removed=true");
}

export async function deleteContentAction(formData) {
  const supabase = await requireAdmin();

  const id = getText(formData, "id");

  if (!id) {
    redirect("/admin?error=invalid-content");
  }

  const { data: record, error: fetchError } = await supabase
    .from("portfolio_content")
    .select("id, section")
    .eq("id", id)
    .maybeSingle();

  if (fetchError || !record) {
    redirect("/admin?error=invalid-content");
  }

  if (record.section === "profile") {
    redirect("/admin?error=profile-delete-blocked");
  }

  const { error } = await supabase
    .from("portfolio_content")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Content delete failed:", error.message);
    redirect("/admin?error=delete-failed");
  }

  revalidatePortfolioPages();

  redirect("/admin?deleted=true");
}
