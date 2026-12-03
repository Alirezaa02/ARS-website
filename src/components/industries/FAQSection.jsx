import { useState } from "react";
import { motion } from "framer-motion";

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="glass glass-hover rounded-2xl p-6">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="font-display text-base font-semibold text-white">{q}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className={`shrink-0 text-accent transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/* Always rendered (not mount/unmount) so the answer is in the static HTML
          crawlers and AI tools read, not just revealed to a visitor who clicks. */}
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{a}</p>
      </motion.div>
    </div>
  );
}

export default function FAQSection({ faqs }) {
  if (!faqs?.length) return null;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {faqs.map((item) => (
        <FAQItem key={item.q} {...item} />
      ))}
    </div>
  );
}
