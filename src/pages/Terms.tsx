import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../ui/anim";

export default function TermsPage() {
  return (
    <main className="py-16">
      <motion.div variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true }} className="mx-auto max-w-6xl px-4">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Terms of Service</h1>
        <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-300 max-w-3xl">
          This site shares personal projects, notes, and demos. Content is provided as-is without warranties. You may browse and link to pages; please request permission before reusing content, images, or code.
        </p>
        <ul className="mt-6 space-y-2 text-sm text-neutral-700 dark:text-neutral-300 max-w-3xl list-disc pl-5">
          <li>Use the contact form for any questions or takedown requests.</li>
          <li>External links are provided for convenience and aren’t endorsements.</li>
          <li>Tools and scripts are for learning; use at your own risk.</li>
        </ul>
      </motion.div>
    </main>
  );
}

