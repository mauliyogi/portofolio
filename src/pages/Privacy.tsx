import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../ui/anim";

export default function PrivacyPage() {
  return (
    <main className="py-16">
      <motion.div variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true }} className="mx-auto max-w-6xl px-4">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-300 max-w-3xl">
          I respect your privacy. The site doesn’t collect personal data beyond basic hosting analytics. If you submit the contact form, your name, email, and message are used only to respond to you and are not shared with third parties.
        </p>
        <ul className="mt-6 space-y-2 text-sm text-neutral-700 dark:text-neutral-300 max-w-3xl list-disc pl-5">
          <li>You can email me to request deletion of any messages you’ve sent.</li>
          <li>Third-party links may have their own privacy policies.</li>
          <li>No cookies or trackers are intentionally added beyond the hosting provider.</li>
        </ul>
      </motion.div>
    </main>
  );
}

