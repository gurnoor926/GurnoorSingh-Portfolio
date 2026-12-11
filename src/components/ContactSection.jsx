import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { profile } from "../data";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 px-4 py-14 sm:px-8 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-10 lg:p-12 dark:border dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-widest text-amber-400 uppercase">
              Get in Touch
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Hiring for Full Stack or MERN roles?
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
              I’m actively looking for full stack, MERN, and software developer opportunities. Feel free to reach out directly via email or connect on GitHub and LinkedIn.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex max-w-full cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 dark:bg-slate-950"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="text-emerald-300">Copied email!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0 text-slate-400" />
                    <span className="truncate">{profile.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-4 transition-colors hover:border-indigo-500/50 hover:bg-slate-800/80 dark:bg-slate-950/80"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-white">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-white">GitHub</div>
                  <div className="font-mono text-xs text-slate-400">@gurnoor926</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-4 transition-colors hover:border-indigo-500/50 hover:bg-slate-800/80 dark:bg-slate-950/80"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400">
                  <LinkedInIcon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-white">LinkedIn</div>
                  <div className="font-mono text-xs text-slate-400">Gurnoor Singh</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
