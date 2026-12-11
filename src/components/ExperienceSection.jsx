import { Briefcase, Calendar } from "lucide-react";
import { experience } from "../data";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 bg-white/60 dark:border-slate-800/80 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
        <div className="mb-8 sm:mb-10">
          <p className="font-mono text-xs font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Career Timeline
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Experience
          </h2>
        </div>

        <div className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-3 before:w-px before:bg-slate-200 sm:space-y-6 sm:before:left-5 dark:before:bg-slate-800">
          {experience.map((item, idx) => (
            <article key={`${item.company}-${item.role}`} className="relative pl-9 sm:pl-14">
              <span
                className={`absolute top-5 left-1 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-slate-50 sm:left-3 dark:ring-slate-950 ${
                  idx === 0
                    ? "bg-indigo-600 dark:bg-indigo-400"
                    : "bg-slate-400 dark:bg-slate-600"
                }`}
              />

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-colors hover:border-slate-300 sm:p-6 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                      {item.role}
                    </h3>
                    <div className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 dark:text-indigo-400">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{item.company}</span>
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span>{item.period}</span>
                  </span>
                </div>

                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.text}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
