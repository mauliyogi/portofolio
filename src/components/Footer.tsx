import React from "react";
import { Mail, Linkedin, Github, Coffee } from "lucide-react";
import { profile } from "../data";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex items-center gap-3 sm:gap-5 text-sm text-neutral-700 dark:text-neutral-300 flex-wrap">
          <span className="text-xs text-neutral-500 dark:text-neutral-400">© {new Date().getFullYear()} {profile.name}</span>
          <a className="inline-flex items-center gap-2 text-[var(--accent)] hover:underline underline-offset-4" href={`mailto:${profile.links.email}`}>
            <Mail size={14} /> Email
          </a>
          {profile.links.linkedin && (
            <a className="inline-flex items-center gap-2 text-[#0A66C2] hover:underline underline-offset-4" href={profile.links.linkedin}>
              <Linkedin size={14} /> LinkedIn
            </a>
          )}
          {profile.links.github && (
            <a className="inline-flex items-center gap-2 text-[#24292e] dark:text-[#c9d1d9] hover:underline underline-offset-4" href={profile.links.github}>
              <Github size={14} /> GitHub
            </a>
          )}
          {profile.links.coffee && (
            <a className="inline-flex items-center gap-2 text-[#FFDD00] hover:underline underline-offset-4" href={profile.links.coffee}>
              <Coffee size={14} /> Buy me a coffee
            </a>
          )}
          <div className="ml-auto hidden sm:flex items-center gap-4 text-xs text-neutral-600 dark:text-neutral-400">
            <a href="/privacy" className="hover:underline underline-offset-4">Privacy Policy</a>
            <a href="/terms" className="hover:underline underline-offset-4">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

