import { Award, Code, Cpu, GraduationCap, Layout, Server, Wrench } from "lucide-react";
import { about, credentials, profile, skillGroups } from "../data";
import portraitImg from "../assets/gurnoor-singh.jpg";

const groupIcons = {
  Languages: Code,
  Frontend: Layout,
  "Backend & Data": Server,
  "Tools & Testing": Wrench,
};

export default function SkillsAboutSection() {
  return (
    <div className="border-t border-slate-200/80 dark:border-slate-800/80">
      <section id="skills" className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
        <div className="mb-8 sm:mb-10">
          <p className="font-mono text-xs font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Technical Toolkit
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Skills &amp; Technologies
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.name] || Cpu;
            return (
              <div
                key={group.name}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    {group.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 sm:text-sm dark:border-slate-700/80 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-500/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="about"
        className="border-t border-slate-200/80 bg-white/60 dark:border-slate-800/80 dark:bg-slate-900/30"
      >
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
          <div className="mb-8 sm:mb-10">
            <p className="font-mono text-xs font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
              Background
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              About &amp; Education
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-12 md:items-stretch lg:gap-8">
            <div className="md:col-span-5 lg:col-span-4">
              <div className="mx-auto h-full max-w-[280px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-sm sm:max-w-[320px] md:max-w-none dark:border-slate-800 dark:bg-slate-900">
                <div className="relative aspect-[3/4] h-full w-full overflow-hidden rounded-xl bg-slate-100 md:aspect-auto md:min-h-[340px] dark:bg-slate-800">
                  <img
                    src={portraitImg}
                    alt={`${profile.name} portrait`}
                    width={768}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_12%]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-4">
                    <p className="font-display text-base font-bold text-white">
                      {profile.name}
                    </p>
                    <p className="font-mono text-xs text-slate-200">
                      {profile.role} &bull; {profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 md:col-span-7 lg:col-span-8">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900/90">
                <p className="text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
                  {about}
                </p>
              </div>

              <div className="grid gap-3 sm:gap-4">
                {credentials.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:gap-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900/90"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400">
                      {idx === 0 ? (
                        <GraduationCap className="h-5 w-5" />
                      ) : (
                        <Award className="h-5 w-5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-slate-950 sm:text-lg dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {item.subtitle}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
