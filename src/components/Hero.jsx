import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { profile, recruiterHighlights } from "../data";
import portraitImg from "../assets/gurnoor-singh.jpg";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not needed if mailto is adjacent
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl dark:bg-amber-400/10" />

      <div className="relative mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:gap-10 sm:px-8 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-24">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{profile.availability}</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl dark:text-white">
            {profile.name}
          </h1>

          <p className="mt-2 font-display text-lg font-semibold text-indigo-700 sm:text-xl dark:text-indigo-400">
            {profile.role}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {profile.headline}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <span>{profile.location}, India</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/25 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:hover:text-slate-950"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <Mail className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 px-3.5 py-3 font-mono text-xs font-medium text-slate-700 transition-colors hover:bg-slate-200/80 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800"
              title="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  <span className="truncate">{profile.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-xl shadow-slate-200/50 backdrop-blur-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-none">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={portraitImg}
                  alt={`${profile.name} — ${profile.role}`}
                  width={768}
                  height={1024}
                  loading="eager"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-2xl border border-slate-200 object-cover object-[50%_10%] shadow-xs sm:h-14 sm:w-14 dark:border-slate-700"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <span className="truncate font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Candidate Snapshot
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-display text-sm font-bold text-slate-900 dark:text-white">
                    {profile.name}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                MERN Stack
              </span>
            </div>

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {recruiterHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800/80 dark:bg-slate-950/60"
                >
                  <dt className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </dd>
                  <dd className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
