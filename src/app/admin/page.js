
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  loginAction,
  logoutAction,
  saveContentAction,
  deleteContentAction,
  saveProfilePictureAction,
  removeProfilePictureAction,
} from "./actions";

export const dynamic = "force-dynamic";

const sections = [
  ["profile", "Profile"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["experience", "Experience"],
  ["certificates", "Certificates"],
  ["achievements", "Achievements"],
  ["learning", "Learning"],
  ["social_links", "Social Links"],
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#11111f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10";

const labelClass = "mb-2 block text-sm font-medium text-zinc-300";

function Field({
  label,
  name,
  value = "",
  placeholder = "",
  type = "text",
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={value}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

function TextField({ label, name, value = "", placeholder = "" }) {
  return (
    <div>
      <label className={labelClass} htmlFor={name}>
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={3}
        defaultValue={value}
        placeholder={placeholder}
        className={`${inputClass} resize-y`}
      />
    </div>
  );
}

function ContentForm({ item }) {
  const content = item?.content || {};
  const isExistingProfile = item?.section === "profile";

  const technologies = Array.isArray(content.technologies)
    ? content.technologies.join(", ")
    : content.technologies || "";

  return (
    <form
      action={saveContentAction}
      className="space-y-5 rounded-2xl border border-white/10 bg-[#10101d] p-5 sm:p-6"
    >
      <input type="hidden" name="id" value={item?.id || ""} />

      <div>
        <label className={labelClass} htmlFor={`section-${item?.id || "new"}`}>
          Section
        </label>
        <select
          id={`section-${item?.id || "new"}`}
          name="section"
          defaultValue={item?.section || "profile"}
          disabled={isExistingProfile}
          className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {sections.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        {isExistingProfile && (
          <p className="mt-2 text-xs text-cyan-400">
            The main Profile section cannot be changed.
          </p>
        )}
      </div>

      <Field
        label="Title / Name"
        name="title"
        value={item?.title || ""}
        placeholder="Enter title or name"
      />

      <TextField
        label="Description"
        name="description"
        value={content.description}
        placeholder="Write a description"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Category / Role"
          name="category"
          value={content.category}
          placeholder="BCA Student / Programming"
        />
        <Field
          label="Level / Tagline"
          name="level"
          value={content.level}
          placeholder="Learning / Building my journey..."
        />
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-5">
        <h3 className="mb-4 font-semibold text-cyan-300">
          About Section Details
        </h3>

        <div className="space-y-4">
          <TextField
            label="About Paragraph 1"
            name="about"
            value={content.about}
          />
          <TextField
            label="About Paragraph 2"
            name="about_more"
            value={content.about_more}
          />
          <Field
            label="Interests"
            name="interests"
            value={content.interests}
          />
          <Field
            label="Education Summary"
            name="education"
            value={content.education}
          />
          <Field
            label="Currently Learning"
            name="learning"
            value={content.learning}
          />
          <Field
            label="Career Goal"
            name="goal"
            value={content.goal}
          />
        </div>
      </div>

      <Field
        label="Technologies (comma separated)"
        name="technologies"
        value={technologies}
        placeholder="Python, Java, SQL"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Date / Period"
          name="date"
          value={content.date}
          placeholder="2026 - Present"
        />
        <Field
          label="Issuer / Organization"
          name="issuer"
          value={content.issuer}
          placeholder="Organization name"
        />
      </div>

      <Field
        label="Website / GitHub / Certificate URL"
        name="website_url"
        value={content.website_url}
        placeholder="https://..."
      />

      {content.image_url && (
        <div className="rounded-xl border border-white/10 p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Existing Content Image
          </p>
          <div className="relative h-36 w-36 overflow-hidden rounded-xl">
            <Image
              src={content.image_url}
              alt={`Image for ${item?.title || "content"}`}
              width={400}
              height={400}
              unoptimized
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            This existing image will be preserved when you update this content.
          </p>
        </div>
      )}

      <Field
        label="Display Order"
        name="sort_order"
        type="number"
        value={String(item?.sort_order ?? 0)}
      />

      <div>
        <label
          className={labelClass}
          htmlFor={`visibility-${item?.id || "new"}`}
        >
          Visibility
        </label>
        <select
          id={`visibility-${item?.id || "new"}`}
          name="is_published"
          defaultValue={item?.is_published === false ? "false" : "true"}
          className={inputClass}
        >
          <option value="true">Published</option>
          <option value="false">Draft / Hidden</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 font-bold text-black transition hover:brightness-110 active:scale-[0.99]"
      >
        {item ? "Update Content" : "Add Content"}
      </button>
    </form>
  );
}

function ProfilePictureSection({ imageUrl }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#10101d] p-6 shadow-xl shadow-black/10 sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-[0.25em] text-cyan-400">
          PROFILE SETTINGS
        </p>
        <h2 className="mt-3 text-2xl font-black">Profile Picture</h2>
        <p className="mt-2 text-sm leading-7 text-zinc-400">
          Upload or change the photo displayed on your homepage.
        </p>
      </div>

      <div className="mb-7 flex flex-wrap items-center gap-6">
        <div className="relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#11111f]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt="Current profile picture"
              width={400}
              height={400}
              unoptimized
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-sm text-zinc-500">
              No photo uploaded
            </span>
          )}
        </div>

        <div>
          <p className="font-semibold text-white">
            {imageUrl ? "Current profile photo" : "No profile photo"}
          </p>
          <p className="mt-2 max-w-xs text-xs leading-6 text-zinc-500">
            JPG, PNG, WEBP or GIF. Maximum file size: 5 MB.
          </p>
        </div>
      </div>

      <form action={saveProfilePictureAction} className="space-y-5">
        <div>
          <label className={labelClass} htmlFor="profile-image">
            {imageUrl ? "Choose New Profile Picture" : "Choose Profile Picture"}
          </label>
          <input
            id="profile-image"
            type="file"
            name="image"
            accept="image/jpeg,image/png,image/webp,image/gif"
            required
            className="w-full rounded-xl border border-white/10 bg-[#11111f] p-3 text-sm text-zinc-300 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-400 file:px-4 file:py-2 file:font-semibold file:text-black"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 font-bold text-black transition hover:brightness-110 sm:w-auto"
        >
          {imageUrl ? "Upload New Picture" : "Upload Profile Picture"}
        </button>
      </form>

      {imageUrl && (
        <form action={removeProfilePictureAction} className="mt-4">
          <button
            type="submit"
            className="w-full rounded-xl border border-red-400/30 px-6 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-400/10 sm:w-auto"
          >
            Remove Profile Picture
          </button>
        </form>
      )}
    </section>
  );
}

export default async function AdminPage({ searchParams }) {
  const params = await searchParams;
  const supabase = await createClient();

  const { data: authData } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;

  let isAdmin = false;
  let records = [];

  if (userId) {
    const { data: admin } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", userId)
      .maybeSingle();

    isAdmin = Boolean(admin);

    if (isAdmin) {
      const { data, error } = await supabase
        .from("portfolio_content")
        .select("*")
        .order("section")
        .order("sort_order", { ascending: true });

      if (error) {
        console.error("Admin content fetch failed:", error.message);
      }

      records = data || [];
    }
  }

  const messages = {
    "login-required": "Please log in first.",
    "invalid-login": "Email or password is incorrect.",
    "not-authorized": "This account is not authorized.",
    "invalid-content": "Please enter valid content.",
    "invalid-image":
      "Choose a valid image under 5 MB. JPG, PNG, WEBP and GIF are supported.",
    "upload-failed": "Image upload failed.",
    "save-failed": "Could not save content.",
    "delete-failed": "Could not delete content.",
    "profile-fetch-failed": "Could not load your profile information.",
    "profile-not-found": "Profile record was not found.",
    "profile-delete-blocked": "The main profile record cannot be deleted.",
  };

  if (!isAdmin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080810] px-5 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#10101d] p-8 shadow-2xl shadow-cyan-950/10">
          <Link
            href="/"
            className="text-sm text-cyan-400 transition hover:text-white"
          >
            ← Back to Portfolio
          </Link>

          <h1 className="mt-8 text-3xl font-black">Admin Login</h1>

          <p className="mt-3 text-sm text-zinc-400">
            Sign in to manage your portfolio.
          </p>

          {params?.error && (
            <p className="mt-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">
              {messages[params.error] || "Something went wrong."}
            </p>
          )}

          <form action={loginAction} className="mt-8 space-y-5">
            <div>
              <label className={labelClass} htmlFor="login-email">
                Email
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass} htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-cyan-400 px-5 py-4 font-bold text-black transition hover:bg-cyan-300"
            >
              Login
            </button>
          </form>
        </div>
      </main>
    );
  }

  const profileRecord = records.find(
    (item) => item.section === "profile"
  );

  const profileImage = profileRecord?.content?.image_url || "";

  return (
    <main className="min-h-screen bg-[#080810] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
              RAJAN PORTFOLIO
            </p>
            <h1 className="mt-3 text-3xl font-black sm:text-4xl">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Manage your website content without editing code.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-xl border border-white/10 px-5 py-3 text-sm transition hover:border-cyan-400 hover:text-cyan-300"
            >
              View Website ↗
            </Link>

            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-xl border border-red-400/30 px-5 py-3 text-sm text-red-300 transition hover:bg-red-400/10"
              >
                Logout
              </button>
            </form>
          </div>
        </header>

        {params?.saved && (
          <p className="mb-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-emerald-300">
            Content saved successfully.
          </p>
        )}

        {params?.deleted && (
          <p className="mb-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-emerald-300">
            Content deleted successfully.
          </p>
        )}

        {params?.["picture-saved"] && (
          <p className="mb-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-emerald-300">
            Profile picture uploaded successfully.
          </p>
        )}

        {params?.["picture-removed"] && (
          <p className="mb-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-emerald-300">
            Profile picture removed successfully.
          </p>
        )}

        {params?.error && (
          <p className="mb-5 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-red-300">
            {messages[params.error] || "Something went wrong."}
          </p>
        )}

        <div className="space-y-10">
          <ProfilePictureSection imageUrl={profileImage} />

          <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
            <section>
              <h2 className="mb-5 text-xl font-bold">Add New Content</h2>
              <ContentForm />
            </section>

            <section>
              <h2 className="mb-5 text-xl font-bold">
                Existing Content ({records.length})
              </h2>

              {records.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#10101d] p-8 text-zinc-400">
                  No content added yet. Use the form to add your first item.
                </div>
              ) : (
                <div className="space-y-6">
                  {records.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-white/10 bg-[#10101d] p-5 shadow-lg shadow-black/10 transition hover:border-white/20 sm:p-7"
                    >
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-widest text-cyan-400">
                            {item.section.replace("_", " ")}
                          </p>
                          <h3 className="mt-2 text-xl font-bold">
                            {item.title}
                          </h3>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            item.is_published
                              ? "bg-emerald-400/10 text-emerald-300"
                              : "bg-zinc-700/40 text-zinc-400"
                          }`}
                        >
                          {item.is_published ? "Published" : "Draft"}
                        </span>
                      </div>

                      <details className="group">
                        <summary className="cursor-pointer list-none text-sm font-semibold text-cyan-300">
                          <span className="group-open:hidden">
                            Edit this content +
                          </span>
                          <span className="hidden group-open:inline">
                            Close editor −
                          </span>
                        </summary>

                        <div className="mt-5">
                          <ContentForm item={item} />
                        </div>
                      </details>

                      {item.section !== "profile" && (
                        <form action={deleteContentAction} className="mt-4">
                          <input
                            type="hidden"
                            name="id"
                            value={item.id}
                          />

                          <button
                            type="submit"
                            className="rounded-lg border border-red-400/20 px-4 py-2 text-sm text-red-300 transition hover:bg-red-400/10"
                          >
                            Delete
                          </button>
                        </form>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
