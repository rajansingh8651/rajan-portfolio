
import Image from "next/image";
import Reveal from "./components/Reveal";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const defaultSkills = [
  { name: "Python", category: "Programming", level: "Learning" },
  { name: "Java", category: "Programming", level: "Learning" },
  { name: "C", category: "Programming", level: "Learning" },
  { name: "HTML & CSS", category: "Web Development", level: "Learning" },
  { name: "JavaScript", category: "Web Development", level: "Learning" },
  { name: "SQL", category: "Database", level: "Learning" },
  { name: "Data Structures", category: "Computer Science", level: "Learning" },
  { name: "Machine Learning", category: "AI / ML", level: "Exploring" },
  { name: "Git & GitHub", category: "Development Tools", level: "Learning" },
];

const defaultProjects = [
  {
    name: "SkillPath AI",
    category: "Machine Learning",
    description:
      "An explainable machine learning-based student skill gap analysis and career guidance system.",
    technologies: ["Python", "Scikit-learn", "Pandas", "Machine Learning"],
    status: "In Development",
    link: "https://github.com/rajansingh8651/SkillPath-AI",
    image: "",
  },
  {
    name: "Student Result Management System",
    category: "Python Development",
    description:
      "A Python application to manage student marks, results, rankings and CSV reports.",
    technologies: ["Python", "CSV", "Data Management"],
    status: "Completed",
    link: "",
    image: "",
  },
];

const navigation = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Certificates", "#certificates"],
  ["Contact", "#contact"],
];

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <Reveal>
      <div className="mb-12">
        <div className="mb-5 flex items-center gap-3">
          <span className="text-xs font-bold tracking-[0.25em] text-cyan-400">
            {number}
          </span>
          <span className="h-px w-10 bg-cyan-400/50" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            {eyebrow}
          </span>
        </div>

        <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h2>

        {description ? (
          <p className="mt-5 max-w-2xl text-sm leading-8 text-zinc-400 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

function SocialLink({ href, children }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 transition hover:text-cyan-300"
    >
      {children}
      <span className="text-cyan-400">↗</span>
    </a>
  );
}

function InfoCard({ number, icon, title, text }) {
  return (
    <Reveal>
      <article className="group h-full rounded-2xl border border-white/[0.08] bg-[#10101b] p-6 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-[#141725]">
        <div className="flex items-center justify-between">
          <span className="text-2xl">{icon}</span>
          <span className="text-xs font-bold text-zinc-600">{number}</span>
        </div>

        <h3 className="mt-7 text-lg font-bold text-white transition group-hover:text-cyan-300">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-zinc-400">{text}</p>
      </article>
    </Reveal>
  );
}

function ProjectCard({ project, index }) {
  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : [];

  return (
    <Reveal delay={index * 0.08}>
      <article className="group grid overflow-hidden rounded-2xl border border-white/10 bg-[#10121a] transition duration-500 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_20px_70px_rgba(34,211,238,0.08)] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#17252b] via-[#141722] to-[#211b32]">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.name}
              width={900}
              height={600}
              unoptimized
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />
          ) : (
            <>
              <div className="absolute h-64 w-64 rounded-full border border-cyan-300/10 transition duration-700 group-hover:scale-125" />
              <div className="absolute h-48 w-48 rounded-full border border-purple-300/20 transition duration-700 group-hover:scale-110" />
              <div className="absolute h-32 w-32 rounded-full border border-cyan-300/20" />
              <span className="relative text-8xl font-black text-white/[0.08] transition duration-500 group-hover:text-cyan-300/20">
                {String(index + 1).padStart(2, "0")}
              </span>
            </>
          )}

          <span className="absolute bottom-5 left-6 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
            {project.category}
          </span>
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
              PROJECT {String(index + 1).padStart(2, "0")}
            </span>

            <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-zinc-400">
              {project.status}
            </span>
          </div>

          <h3 className="mt-6 text-3xl font-black tracking-tight transition group-hover:text-cyan-200 sm:text-4xl">
            {project.name}
          </h3>

          <p className="mt-5 text-sm leading-8 text-zinc-400">
            {project.description}
          </p>

          {technologies.length > 0 ? (
            <div className="mt-7 flex flex-wrap gap-2">
              {technologies.map((technology, i) => (
                <span
                  key={`${technology}-${i}`}
                  className="rounded-md border border-white/[0.06] bg-white/[0.06] px-3 py-2 text-xs text-zinc-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          ) : null}

          {project.link && project.link !== "#" ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-cyan-300 transition-all hover:gap-5"
            >
              View Project <span>↗</span>
            </a>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}

function ContentCard({ item, type }) {
  return (
    <Reveal>
      <article className="group h-full rounded-xl border border-white/[0.08] bg-[#10121a] p-6 transition duration-500 hover:-translate-y-1 hover:border-cyan-400/30">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h4 className="font-bold text-white transition group-hover:text-cyan-300">
            {item.title}
          </h4>

          {item.content?.date ? (
            <span className="text-xs text-cyan-300">
              {item.content.date}
            </span>
          ) : null}
        </div>

        {item.content?.issuer ? (
          <p className="mt-2 text-xs text-purple-300">
            {item.content.issuer}
          </p>
        ) : null}

        {item.content?.category ? (
          <p className="mt-2 text-xs text-zinc-500">
            {item.content.category}
          </p>
        ) : null}

        {item.content?.description ? (
          <p className="mt-3 text-sm leading-7 text-zinc-400">
            {item.content.description}
          </p>
        ) : null}

        {item.content?.image_url ? (
          <Image
            src={item.content.image_url}
            alt={item.title || type}
            width={800}
            height={500}
            unoptimized
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="mt-5 max-h-64 w-full rounded-lg object-cover"
          />
        ) : null}

        {item.content?.website_url ? (
          <a
            href={item.content.website_url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:gap-4"
          >
            View {type} ↗
          </a>
        ) : null}
      </article>
    </Reveal>
  );
}

export default async function Home() {
  const supabase = await createClient();

  const { data: records, error } = await supabase
    .from("portfolio_content")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Portfolio content fetch failed:", error.message);
  }

  const items = Array.isArray(records) ? records : [];

  const getItems = (section) =>
    items.filter((item) => item.section === section);

  const profile = getItems("profile")[0];

  const profileContent =
    profile?.content && typeof profile.content === "object"
      ? profile.content
      : {};

  const name = String(profile?.title || "Rajan Singh Rajput").trim();
  const nameParts = name.split(/\s+/);
  const firstName = nameParts.slice(0, -1).join(" ") || name;
  const lastName =
    nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";

  const tagline =
    profileContent.level || "Building my journey in technology.";

  const bio =
    profileContent.description ||
    "I am a BCA student passionate about programming, software development and exploring Artificial Intelligence.";

  const about =
    profileContent.about ||
    "I am Rajan Singh Rajput, currently pursuing a Bachelor of Computer Applications. I am building my foundation in computer science and software development through academic learning and practical projects.";

  const aboutMore =
    profileContent.about_more ||
    "I enjoy learning new technologies, solving problems and turning ideas into useful applications. My goal is to grow as a software developer and continuously improve my technical skills.";

  const profileImage =
    typeof profileContent.image_url === "string"
      ? profileContent.image_url.trim()
      : "";

  const skillsFromDatabase = getItems("skills").map((item) => ({
    name: item.title || "Untitled Skill",
    category: item.content?.category || "General",
    level: item.content?.level || "Learning",
  }));

  const skills =
    skillsFromDatabase.length > 0 ? skillsFromDatabase : defaultSkills;

  const projectsFromDatabase = getItems("projects").map((item) => ({
    name: item.title || "Untitled Project",
    category: item.content?.category || "Project",
    description: item.content?.description || "",
    technologies: Array.isArray(item.content?.technologies)
      ? item.content.technologies
      : [],
    status: item.content?.level || "In Development",
    link: item.content?.website_url || "",
    image: item.content?.image_url || "",
  }));

  const projects =
    projectsFromDatabase.length > 0
      ? projectsFromDatabase
      : defaultProjects;

  const education = getItems("education");
  const experience = getItems("experience");
  const learning = getItems("learning");
  const certificates = getItems("certificates");
  const achievements = getItems("achievements");
  const socialLinks = getItems("social_links");

  const github =
    socialLinks.find((item) =>
      String(item.title || "").toLowerCase().includes("github")
    )?.content?.website_url || "https://github.com/rajansingh8651";

  const linkedin =
    socialLinks.find((item) =>
      String(item.title || "").toLowerCase().includes("linkedin")
    )?.content?.website_url ||
    "https://www.linkedin.com/in/rajansingh8/";

  const journey = [
    ...education.map((item) => ({
      title: item.title || "Education",
      category: item.content?.category || "Education",
      description: item.content?.description || "",
      date: item.content?.date || "Present",
    })),
    ...experience.map((item) => ({
      title: item.title || "Experience",
      category: item.content?.category || "Experience",
      description: item.content?.description || "",
      date: item.content?.date || "Experience",
    })),
    ...learning.map((item) => ({
      title: item.title || "Learning",
      category: item.content?.category || "Learning",
      description: item.content?.description || "",
      date: item.content?.date || "Ongoing",
    })),
  ];

  const timeline =
    journey.length > 0
      ? journey
      : [
          {
            title: "Bachelor of Computer Applications",
            category: "Education",
            description:
              "Building a strong foundation in computer science, programming and software development.",
            date: "Present",
          },
          {
            title: "SkillPath AI",
            category: "Machine Learning Project",
            description:
              "Developing an explainable machine learning-based system for student skill gap analysis and career guidance.",
            date: "Ongoing",
          },
          {
            title: "Technical Skill Development",
            category: "Personal Growth",
            description:
              "Learning programming, databases, web development and artificial intelligence.",
            date: "Continuous",
          },
        ];

  const stats = [
    { value: skills.length, label: "Technical Skills" },
    { value: projects.length, label: "Projects" },
    { value: certificates.length, label: "Certificates" },
  ];

  const infoCards = [
    {
      number: "01",
      icon: "🎓",
      title: "Education",
      text: profileContent.education || "Bachelor of Computer Applications",
    },
    {
      number: "02",
      icon: "✦",
      title: "Interests",
      text:
        profileContent.interests ||
        "Programming, AI, Web Development and Technology.",
    },
    {
      number: "03",
      icon: "⌘",
      title: "Currently Learning",
      text:
        profileContent.learning ||
        "Exploring new concepts and improving through practice.",
    },
    {
      number: "04",
      icon: "↗",
      title: "Career Goal",
      text: profileContent.goal || "Becoming a skilled software developer.",
    },
  ];

  return (
    <main
      id="home"
      className="min-h-screen overflow-hidden bg-[#08090d] text-white selection:bg-cyan-300 selection:text-black"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="absolute -left-40 top-20 h-96 w-96 animate-pulse rounded-full bg-cyan-500/[0.08] blur-[140px]" />

        <div className="absolute -right-40 top-[40%] h-96 w-96 animate-pulse rounded-full bg-purple-600/[0.08] blur-[140px]" />

        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-[140px]" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#08090d]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a
            href="#home"
            aria-label="Rajan Singh Rajput - Home"
            className="inline-flex items-center transition duration-300 hover:scale-105"
          >
            <Image
              src="/rs-logo.png"
              alt="Rajan Singh Rajput Logo"
              width={48}
              height={48}
              priority
              unoptimized
              className="h-11 w-11 rounded-lg object-contain"
            />
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navigation.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm text-zinc-400 transition duration-300 hover:text-cyan-300"
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-bold text-black transition duration-300 hover:-translate-y-1 hover:bg-white sm:inline-flex"
          >
            Let&apos;s Talk ↗
          </a>

          <details className="relative md:hidden">
            <summary className="list-none cursor-pointer rounded-lg border border-white/10 px-4 py-2 text-xl text-cyan-300">
              ☰
            </summary>

            <div className="absolute right-0 top-14 flex w-52 flex-col gap-5 rounded-xl border border-white/10 bg-[#11121a] p-6 shadow-2xl">
              {navigation.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-sm text-zinc-300 transition hover:text-cyan-300"
                >
                  {label}
                </a>
              ))}
            </div>
          </details>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative z-10 px-6 pb-24 pt-24 lg:px-10 lg:pb-32 lg:pt-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div>
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2 text-xs font-semibold text-cyan-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                {profileContent.category ||
                  "BCA STUDENT · ASPIRING DEVELOPER"}
              </div>

              <p className="mb-5 text-sm font-medium tracking-widest text-zinc-500">
                HELLO, WORLD! I&apos;M
              </p>

              <h1 className="text-6xl font-black leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl xl:text-9xl">
                {firstName}
                {lastName ? (
                  <span className="mt-3 block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {lastName}.
                  </span>
                ) : null}
              </h1>

              <div className="mt-9 flex items-center gap-4">
                <span className="h-px w-12 bg-cyan-400" />
                <h2 className="text-lg font-semibold text-zinc-200 sm:text-xl">
                  {tagline}
                </h2>
              </div>

              <p className="mt-7 max-w-xl text-sm leading-8 text-zinc-400 sm:text-base">
                {bio}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-cyan-300 px-7 py-4 text-sm font-bold text-black transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_10px_40px_rgba(34,211,238,0.2)]"
                >
                  Explore My Work ↗
                </a>

                <a
                  href="#about"
                  className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-300"
                >
                  About Me
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-7 border-t border-white/10 pt-7">
                <SocialLink href={github}>GitHub</SocialLink>
                <SocialLink href={linkedin}>LinkedIn</SocialLink>
              </div>
            </div>
          </Reveal>

          {/* PROFILE VISUAL */}
          <Reveal delay={0.2} direction="left">
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-5 rounded-full bg-cyan-400/10 blur-[70px]" />

              <div className="relative rounded-[2rem] border border-white/10 bg-[#11121a] p-3 shadow-2xl transition duration-500 hover:border-cyan-400/30">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
                  <div className="flex gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  </div>

                  <span className="text-[10px] tracking-[0.2em] text-zinc-500">
                    PROFILE.EXE
                  </span>
                </div>

                <div className="relative m-3 aspect-[4/4.5] overflow-hidden rounded-2xl bg-gradient-to-br from-[#18242b] via-[#141622] to-[#24203a]">
                  {profileImage ? (
                    <Image
                      src={profileImage}
                      alt={name}
                      width={700}
                      height={800}
                      unoptimized
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : null}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6">
                    <p className="text-xs font-bold tracking-[0.25em] text-cyan-300">
                      DEVELOPER IN PROGRESS
                    </p>

                    <h3 className="mt-2 text-2xl font-black">{name}</h3>
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-white/10 px-2 py-5 text-center">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-2xl font-black text-cyan-300">
                        {String(stat.value).padStart(2, "0")}
                      </p>

                      <p className="mt-1 text-[9px] uppercase tracking-wider text-zinc-500">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute -right-5 top-20 hidden rounded-xl border border-cyan-400/20 bg-[#11121a] px-5 py-4 shadow-xl sm:block">
                <p className="text-xs text-zinc-500">CURRENT STATUS</p>

                <p className="mt-2 flex items-center gap-2 text-sm font-bold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Learning &amp; Building
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="relative z-10 border-t border-white/10 px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="01"
            eyebrow="About Me"
            title="A little about who I am."
            description="Beyond the code, here is the person, interests and ambitions behind this portfolio."
          />

          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div className="border-l-2 border-cyan-400/60 pl-7">
                <p className="text-lg leading-9 text-zinc-300">{about}</p>

                <p className="mt-6 text-base leading-9 text-zinc-400">
                  {aboutMore}
                </p>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-cyan-300 transition hover:gap-5"
                >
                  Let&apos;s connect <span>→</span>
                </a>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {infoCards.map((item) => (
                <InfoCard key={item.number} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="relative z-10 bg-[#0e1017] px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="02"
            eyebrow="My Toolkit"
            title="Technologies I&apos;m exploring."
            description="A growing collection of tools and technologies I am learning and using in my development journey."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => (
              <Reveal
                key={`${skill.name}-${index}`}
                delay={index * 0.04}
              >
                <article className="group flex h-full items-center gap-5 rounded-xl border border-white/[0.07] bg-[#141620] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.04]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-sm font-black text-cyan-300 transition group-hover:bg-cyan-300 group-hover:text-black">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-white transition group-hover:text-cyan-300">
                      {skill.name}
                    </h3>

                    <p className="mt-1 text-xs text-zinc-500">
                      {skill.category}
                    </p>
                  </div>

                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-zinc-400">
                    {skill.level}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="relative z-10 px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="03"
            eyebrow="Selected Work"
            title="Ideas turned into projects."
            description="A selection of practical projects where I apply what I learn and build useful applications."
          />

          <div className="space-y-7">
            {projects.map((project, index) => (
              <ProjectCard
                key={`${project.name}-${index}`}
                project={project}
                index={index}
              />
            ))}
          </div>

          <div className="mt-10">
            <SocialLink href={github}>Explore more on GitHub</SocialLink>
          </div>
        </div>
      </section>

      {/* EDUCATION & JOURNEY */}
      <section
        id="journey"
        className="relative z-10 bg-[#0e1017] px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="04"
            eyebrow="My Journey"
            title="Learning never stops."
            description="My academic background, experiences and the steps I am taking to grow."
          />

          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <h3 className="mb-7 text-xl font-bold">Education</h3>

              {education.length > 0 ? (
                <div className="space-y-4">
                  {education.map((item, index) => (
                    <ContentCard
                      key={item.id || index}
                      item={item}
                      type="Education"
                    />
                  ))}
                </div>
              ) : (
                <Reveal>
                  <article className="rounded-xl border border-white/[0.08] bg-[#141620] p-6">
                    <p className="text-xs font-bold text-cyan-300">
                      CURRENTLY PURSUING
                    </p>

                    <h4 className="mt-3 text-xl font-bold">
                      Bachelor of Computer Applications
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                      Building knowledge in programming, databases, computer
                      networks, software engineering and machine learning.
                    </p>
                  </article>
                </Reveal>
              )}
            </div>

            <div>
              <h3 className="mb-7 text-xl font-bold">
                Experience &amp; Learning
              </h3>

              <div className="relative ml-2 border-l border-cyan-400/30 pl-7">
                {timeline.map((item, index) => (
                  <Reveal key={`${item.title}-${index}`}>
                    <article className="relative pb-8 last:pb-0">
                      <span className="absolute -left-[34px] top-1 h-3 w-3 rounded-full border-2 border-cyan-300 bg-[#0e1017]" />

                      <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                        {item.category}
                      </p>

                      <h4 className="mt-2 text-lg font-bold">{item.title}</h4>

                      <p className="mt-1 text-xs text-zinc-500">
                        {item.date}
                      </p>

                      <p className="mt-3 text-sm leading-7 text-zinc-400">
                        {item.description}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section
        id="certificates"
        className="relative z-10 px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="05"
            eyebrow="Milestones"
            title="Progress worth remembering."
            description="Certificates and achievements collected along my learning journey."
          />

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="mb-6 text-xl font-bold">Certificates</h3>

              {certificates.length > 0 ? (
                <div className="grid gap-4">
                  {certificates.map((item, index) => (
                    <ContentCard
                      key={item.id || index}
                      item={item}
                      type="Certificate"
                    />
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-white/10 bg-[#10121a] p-6 text-sm leading-7 text-zinc-400">
                  Certificates added through the admin dashboard will appear
                  here.
                </p>
              )}
            </div>

            <div>
              <h3 className="mb-6 text-xl font-bold">Achievements</h3>

              {achievements.length > 0 ? (
                <div className="grid gap-4">
                  {achievements.map((item, index) => (
                    <ContentCard
                      key={item.id || index}
                      item={item}
                      type="Achievement"
                    />
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-white/10 bg-[#10121a] p-6 text-sm leading-7 text-zinc-400">
                  Your achievements will appear here when added through admin.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CURRENTLY LEARNING */}
      {learning.length > 0 ? (
        <section className="relative z-10 bg-[#0e1017] px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              number="06"
              eyebrow="Currently Exploring"
              title="Always curious. Always growing."
              description="Topics and technologies I am currently exploring."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {learning.map((item, index) => (
                <Reveal key={item.id || index} delay={index * 0.05}>
                  <article className="h-full rounded-xl border border-white/10 bg-[#141620] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40">
                    <span className="text-2xl text-purple-300">✦</span>

                    <h3 className="mt-5 font-bold">{item.title}</h3>

                    <p className="mt-2 text-xs text-purple-300">
                      {item.content?.category || "Learning"}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                      {item.content?.description || ""}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* CONTACT */}
      <section
        id="contact"
        className="relative z-10 px-6 py-28 lg:px-10 lg:py-36"
      >
        <Reveal>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-[#14202a] via-[#11131e] to-[#20172d] px-7 py-16 text-center sm:px-16 sm:py-24">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-purple-500/10 blur-[100px]" />

            <div className="relative">
              <p className="text-xs font-bold tracking-[0.3em] text-cyan-300">
                07 / GET IN TOUCH
              </p>

              <h2 className="mt-7 text-4xl font-black leading-tight sm:text-6xl">
                Have an idea?
                <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                  Let&apos;s build it.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-zinc-400 sm:text-base">
                I am always interested in learning, connecting with people
                and exploring opportunities in technology. Let&apos;s connect
                and grow together.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-5">
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-cyan-300 px-8 py-4 text-sm font-bold text-black transition duration-300 hover:-translate-y-1 hover:bg-white"
                >
                  GitHub ↗
                </a>

                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/20 px-8 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-300"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row">
          <div>
            <a
              href="#home"
              aria-label="Back to home"
              className="inline-flex transition duration-300 hover:scale-105"
            >
              <Image
                src="/rs-logo.png"
                alt="Rajan Singh Rajput Logo"
                width={44}
                height={44}
                unoptimized
                className="h-10 w-10 rounded-lg object-contain"
              />
            </a>

            <p className="mt-2 text-xs text-zinc-500">
              © {new Date().getFullYear()} {name}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-500">
            <SocialLink href={github}>GitHub</SocialLink>
            <SocialLink href={linkedin}>LinkedIn</SocialLink>

            <a href="#home" className="transition hover:text-cyan-300">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
