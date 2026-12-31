'use client';

import { useState } from 'react';

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: 'Can we start with one module and add more later?',
    a: "Yes. Most organizations start with the modules that solve their most immediate problems and add others as their program grows. Your data carries over - nothing needs to be re-entered.",
  },
  {
    q: 'How long does onboarding take?',
    a: 'Most organizations are fully operational within two weeks. We handle the data import from whatever format you have - CSV, spreadsheets, even PDFs - and configure your roles and permissions.',
  },
  {
    q: 'Can we use just one module?',
    a: 'Yes. Every plan includes Volunteers as the core module, and you can add Legislative, Pipeline, or PAC individually based on what your operation needs.',
  },
  {
    q: 'Is our data secure?',
    a: "Every organization's data is completely isolated in its own tenant. Role-based access controls, full audit logging, and encrypted connections. No shared databases, no co-mingled data.",
  },
  {
    q: 'Do you integrate with other tools?',
    a: 'GroundGame is a standalone platform, not a plugin for another system. We import data from CSV and spreadsheets, and export any list as CSV. API access is available on Enterprise plans.',
  },
];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path d="M3 5L7 9L11 5" />
    </svg>
  );
}

export default function ContactFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div>
      {FAQS.map((faq, i) => (
        <div key={i} className="border-b border-rule-2">
          <button
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
            className="w-full text-left py-4 flex items-start justify-between gap-4"
          >
            <span className="text-[15px] font-medium text-text leading-snug">{faq.q}</span>
            <ChevronIcon open={openIdx === i} />
          </button>
          <div
            className={`overflow-hidden transition-all duration-200 ${
              openIdx === i ? 'max-h-48' : 'max-h-0'
            }`}
          >
            <p className="pb-4 text-[14px] text-text-2 leading-[1.7]">{faq.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
