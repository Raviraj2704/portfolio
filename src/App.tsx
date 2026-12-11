import { useEffect, useState, type SyntheticEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Images,
  Mail,
  Phone,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { portfolio, type Project, type SkillGroup } from "./data/portfolio";

function isPlayableVideoUrl(url: string): boolean {
  const cleanUrl = url.split("?")[0].toLowerCase();
  return (
    cleanUrl.endsWith(".mp4") ||
    cleanUrl.endsWith(".webm") ||
    cleanUrl.endsWith(".mov") ||
    (cleanUrl.includes("res.cloudinary.com") &&
      cleanUrl.includes("/video/upload/"))
  );
}

function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function App() {
  const [copied, setCopied] = useState(false);
  const [activeGallery, setActiveGallery] = useState<{
    images: string[];
    index: number;
    title: string;
  } | null>(null);
  const [activeVideo, setActiveVideo] = useState<{
    src: string;
    poster: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeVideo) setActiveVideo(null);
        if (activeGallery) setActiveGallery(null);
        return;
      }
      if (!activeGallery || activeGallery.images.length <= 1) return;
      if (e.key === "ArrowRight") {
        setActiveGallery((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.images.length }
            : null
        );
      } else if (e.key === "ArrowLeft") {
        setActiveGallery((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.images.length) % prev.images.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeGallery, activeVideo]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${portfolio.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0e14] text-slate-100 antialiased selection:bg-indigo-500/30">
      {/* Sticky Minimal Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0b0e14]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-white"
          >
            {portfolio.name}
          </a>
          <nav className="flex items-center gap-5 text-sm text-slate-300">
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
            <a
              href={portfolio.resumeUrl}
              download
              className="hidden items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/15 px-3 py-1.5 text-xs font-medium text-indigo-300 transition hover:bg-indigo-500/25 sm:inline-flex"
            >
              <Download className="size-3.5" />
              Resume PDF
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5">
        {/* 1. HERO SECTION */}
        <section className="border-b border-slate-800/80 py-14 sm:py-16">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {portfolio.name}{" "}
              <span className="text-indigo-400">— {portfolio.role}</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {portfolio.hook}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
              >
                View Projects
                <ArrowDown className="size-4" />
              </a>

              <a
                href={portfolio.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
              >
                <Download className="size-4" />
                Download Resume (PDF)
              </a>
            </div>

            {/* Quick Profile Links */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
              <a
                href={portfolio.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <GitHubIcon className="size-4" />
                GitHub
              </a>
              <span className="text-slate-700">•</span>
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
              <span className="text-slate-700">•</span>
              <a
                href={`mailto:${portfolio.email}`}
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Mail className="size-4" />
                {portfolio.email}
              </a>
            </div>
          </div>
        </section>

        {/* 2. PROJECTS I HAVE WORKED ON PERSONALLY */}
        <section
          id="projects"
          className="scroll-mt-16 border-b border-slate-800/80 py-14"
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Projects I Have Worked On Personally
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Live deployed applications, architecture context, and demos—click
              any screenshot to view fullscreen.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {portfolio.projects.map((project: Project) => {
              const galleryCount = project.gallery?.length ?? 1;
              const videoUrl = project.videoUrl?.trim();

              return (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 transition hover:border-slate-700"
                >
                  {/* Top Visual (Clickable Fullscreen Lightbox) */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveGallery({
                        images: project.gallery?.length
                          ? project.gallery
                          : [project.image],
                        index: 0,
                        title: project.title,
                      })
                    }
                    className="group relative aspect-video w-full cursor-zoom-in overflow-hidden border-b border-slate-800 bg-slate-950 text-left"
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      onError={(e: SyntheticEvent<HTMLImageElement>) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-md bg-black/75 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-sm">
                      {galleryCount > 1 ? (
                        <>
                          <Images className="size-3.5" />
                          {galleryCount} photos • Click to expand
                        </>
                      ) : (
                        "Click to expand"
                      )}
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {project.pitch}
                    </p>

                    {/* Reference & Initiative Tag */}
                    <div className="mt-4 rounded-xl border border-indigo-500/25 bg-indigo-500/10 p-3 text-xs leading-relaxed text-indigo-200">
                      <span className="mb-1 inline-flex items-center gap-1 font-semibold tracking-wide text-indigo-300 uppercase">
                        <Sparkles className="size-3.5" />
                        Reference & Initiative
                      </span>
                      <p>{project.initiative}</p>
                    </div>

                    {/* What It Does & How It's Built */}
                    <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                      <p>
                        <span className="font-semibold text-white">
                          What It Does:{" "}
                        </span>
                        {project.whatItDoes}
                      </p>
                      <p>
                        <span className="font-semibold text-white">
                          How It&apos;s Built:{" "}
                        </span>
                        {project.howItsBuilt}
                      </p>
                    </div>

                    {/* Tech Stack Badges */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Zero-Friction Action Bar */}
                    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-indigo-500"
                        >
                          Live App
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      )}

                      {videoUrl &&
                        (isPlayableVideoUrl(videoUrl) ? (
                          <button
                            type="button"
                            onClick={() =>
                              setActiveVideo({
                                src: videoUrl,
                                poster: project.image,
                                title: project.title,
                              })
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/25"
                          >
                            <Play className="size-3.5 fill-current" />
                            Watch Demo
                          </button>
                        ) : (
                          <a
                            href={videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/25"
                          >
                            <Play className="size-3.5 fill-current" />
                            Watch Demo
                          </a>
                        ))}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                        >
                          <Code2 className="size-3.5" />
                          GitHub Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. TECHNICAL SKILLS & CERTIFICATIONS */}
        <section
          id="skills"
          className="scroll-mt-16 border-b border-slate-800/80 py-14"
        >
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Technical Skills & Certifications
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {portfolio.skills.map((group: SkillGroup) => (
              <div
                key={group.category}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-5"
              >
                <h3 className="text-sm font-semibold tracking-wide text-indigo-300 uppercase">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 4. FOOTER / DIRECT CONTACT */}
      <footer id="contact" className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/40 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
            <a
              href={`mailto:${portfolio.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="size-4 text-indigo-400" />
              {portfolio.email}
            </a>
            <a
              href={`tel:${portfolio.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Phone className="size-4 text-indigo-400" />
              {portfolio.phone}
            </a>
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <LinkedInIcon className="size-4 text-indigo-400" />
              LinkedIn
            </a>
            <a
              href={portfolio.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <GitHubIcon className="size-4 text-indigo-400" />
              GitHub
            </a>
          </div>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-emerald-400" />
                Copied Email
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                Copy Email
              </>
            )}
          </button>
        </div>
      </footer>

      {/* Fullscreen Image & Multi-Photo Gallery Lightbox */}
      {activeGallery && (
        <div
          onClick={() => setActiveGallery(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setActiveGallery(null)}
            aria-label="Close fullscreen image"
            className="absolute top-4 right-4 cursor-pointer rounded-full border border-slate-700 bg-slate-900/90 p-2 text-slate-200 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="size-5" />
          </button>

          {activeGallery.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveGallery((prev) =>
                    prev
                      ? {
                          ...prev,
                          index:
                            (prev.index - 1 + prev.images.length) %
                            prev.images.length,
                        }
                      : null
                  );
                }}
                aria-label="Previous screenshot"
                className="absolute left-4 cursor-pointer rounded-full border border-slate-700 bg-slate-900/90 p-2.5 text-slate-200 transition hover:bg-slate-800 hover:text-white"
              >
                <ChevronLeft className="size-6" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveGallery((prev) =>
                    prev
                      ? { ...prev, index: (prev.index + 1) % prev.images.length }
                      : null
                  );
                }}
                aria-label="Next screenshot"
                className="absolute right-4 cursor-pointer rounded-full border border-slate-700 bg-slate-900/90 p-2.5 text-slate-200 transition hover:bg-slate-800 hover:text-white"
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center gap-3"
          >
            <img
              src={activeGallery.images[activeGallery.index]}
              alt={`${activeGallery.title} screenshot ${activeGallery.index + 1}`}
              className="max-h-[85vh] max-w-[90vw] rounded-xl border border-slate-800 bg-slate-950 object-contain shadow-2xl"
            />
            {activeGallery.images.length > 1 && (
              <span className="rounded-full bg-slate-900/90 px-3 py-1 text-xs font-medium text-slate-300">
                {activeGallery.index + 1} / {activeGallery.images.length}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Fullscreen Video Modal (Cloudinary / Direct MP4) */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            aria-label="Close demo video"
            className="absolute top-4 right-4 cursor-pointer rounded-full border border-slate-700 bg-slate-900/90 p-2 text-slate-200 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="size-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-4xl flex-col items-center gap-3"
          >
            <p className="text-center text-sm font-medium text-slate-200">
              {activeVideo.title} — Demo
            </p>
            <video
  src={activeVideo.src}
  poster={activeVideo.poster}
  controls
  autoPlay
  playsInline
  muted={false}
  onLoadedMetadata={(e) => {
    e.currentTarget.muted = false;
    e.currentTarget.volume = 1;
  }}
  className="max-h-[80vh] w-full rounded-xl border border-white/10 bg-black shadow-2xl"
/>
          </div>
        </div>
      )}
    </div>
  );
}