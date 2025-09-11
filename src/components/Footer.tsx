import React from "react";
import { Mail, Linkedin, Github, Coffee, Youtube } from "lucide-react";
import { profile } from "../data";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex items-center gap- sm:gap-2 text-sm text-neutral-700 dark:text-neutral-300 flex-wrap">
          <span className="text-xs text-neutral-500 dark:text-neutral-400">© {new Date().getFullYear()} {profile.name}</span>
          <a
            className="group inline-flex items-center gap-2 text-[var(--accent)] hover:underline underline-offset-4"
            href={`mailto:${profile.links.email}`}
          >
            <Mail size={14} />
            <span className="overflow-hidden max-w-0 group-hover:max-w-[6ch] transition-[max-width] duration-500 ease-out">
              <span className="inline-block -translate-x-1 text-[#24292e] dark:text-[#c9d1d9] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                Email
              </span>
            </span>
          </a>
          <a
            className="group inline-flex items-center gap-2 text-[var(--accent)] hover:underline underline-offset-4"
            href={`${profile.links.linkedin}`}
          >
            <Linkedin size={14} />
            <span className="overflow-hidden max-w-0 group-hover:max-w-[8ch] transition-[max-width] duration-500 ease-out">
              <span className="inline-block -translate-x-1 text-[#24292e] dark:text-[#c9d1d9] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                LinkedIn
              </span>
            </span>
          </a>
          <a
            className="group inline-flex items-center gap-2 text-[var(--accent)] hover:underline underline-offset-4"
            href={`${profile.links.github}`}
          >
            <Github size={14} />
            <span className="overflow-hidden max-w-0 group-hover:max-w-[6ch] transition-[max-width] duration-500 ease-out">
              <span className="inline-block -translate-x-1 text-[#24292e] dark:text-[#c9d1d9] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                Github
              </span>
            </span>
          </a> 
          <a
            className="group inline-flex items-center gap-2 text-[var(--accent)] hover:underline underline-offset-4"
            href={`${profile.links.Youtube}`}
          >
            <Youtube size={14} />
            <span className="overflow-hidden max-w-0 group-hover:max-w-[8ch] transition-[max-width] duration-500 ease-out">
              <span className="inline-block -translate-x-1 text-[#24292e] dark:text-[#c9d1d9] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                Youtube
              </span>
            </span>
          </a>
          <a
            className="group inline-flex items-center gap-2 text-[var(--accent)] hover:underline underline-offset-4"
            href={`${profile.links.coffee}`}
          >
            <Coffee size={14} />
            <span className="overflow-hidden">
              <span className="inline-block text-[#24292e] dark:text-[#c9d1d9]">
                Buy me ko-fi
              </span>
            </span>
          </a>
          <div className="ml-auto hidden sm:flex items-center gap-4 text-xs text-neutral-600 dark:text-neutral-400">
            <a href="/privacy" className="hover:underline underline-offset-4">Privacy Policy</a>
            <a href="/terms" className="hover:underline underline-offset-4">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

