import { ArrowUpRight, CheckCircle2, Code2, FolderGit2 } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { projects } from "../data";

export default function ProjectsSection() {
  return (
    <section id="work" className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
      <div className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Selected Work
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Projects
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
          Real-time platforms, secure file workflows, and full-stack applications built for reliability and clean user experience.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className={`group relative flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-1 sm:p-6 ${
              project.featured
                ? "border-indigo-200 bg-gradient-to-br from-white via-white to-indigo-50/70 shadow-lg shadow-indigo-950/5 hover:border-indigo-300 md:col-span-2 lg:col-span-3 dark:border-indigo-500/30 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40 dark:shadow-none dark:hover:border-indigo-400/50"
                : "border-slate-200/90 bg-white shadow-sm hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none dark:hover:border-slate-700"
            }`}
          >
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${
                    project.featured
                      ? "bg-amber-400/20 text-amber-900 dark:bg-amber-400/15 dark:text-amber-300"
                      : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {project.featured ? (
                    <Code2 className="h-3.5 w-3.5" />
                  ) : (
                    <FolderGit2 className="h-3.5 w-3.5" />
                  )}
                  <span>{project.category}</span>
                </span>

                {(project.liveUrl || project.repoUrl) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:hover:text-slate-950"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                {project.title}
              </h3>

              <p
                className={`mt-3 leading-relaxed text-slate-600 dark:text-slate-300 ${
                  project.featured ? "max-w-3xl text-base" : "text-sm sm:text-base"
                }`}
              >
                {project.text}
              </p>

              {project.highlights?.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-950/70 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
