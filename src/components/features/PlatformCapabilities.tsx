const CAPABILITIES = [
  {
    title: 'Unified people CRM',
    text: "One person record across all modules. A member who volunteers, gets cultivated as a prospect, and sits on your PAC committee: one record, not three.",
  },
  {
    title: 'Global search',
    text: "Press Cmd+K to search across people, legislators, prospects, candidates, and events. Find anything in your political program instantly.",
  },
  {
    title: 'CSV import and export',
    text: "Bulk import legislators, prospects, candidates, and volunteers from CSV. Download template files with field reference guides. Export any list with active filters.",
  },
  {
    title: 'Role-based permissions',
    text: "Four roles from Administrator to Read only with 50+ granular permission keys. Read-only users see everything, change nothing. PAC committee members see only their votes.",
  },
  {
    title: 'PDF reports',
    text: "Professional reports exportable as PDF: lobby visit reports, legislator report cards, PAC financial dashboards, and board transaction reports.",
  },
  {
    title: 'Offline-first field tools',
    text: "Progressive Web App support. Install on any phone. Visit logging and event check-in work without internet and sync when you reconnect.",
  },
  {
    title: 'Multi-tenant architecture',
    text: "Every organization's data is completely isolated. Parent organizations can have read access across locals without shared passwords.",
  },
  {
    title: 'Full Audit Trail',
    text: "Every action logged with timestamp, user, and IP. PAC contribution decisions, committee votes, and administrative changes are permanently recorded.",
  },
];

export default function PlatformCapabilities() {
  return (
    <section className="pt-24 pb-20">
      <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-[14px]">
        Platform Capabilities
      </div>
      <h2
        className="font-display font-light leading-[1.1] tracking-[-0.01em] text-text mb-5"
        style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
      >
        Built into every module.
      </h2>
      <p className="text-[16px] text-text-2 leading-[1.7] max-w-[540px] mb-14">
        Some things aren&apos;t a module. They&apos;re how the platform works,
        underneath everything above.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {CAPABILITIES.map(({ title, text }) => (
          <div
            key={title}
            className="pt-6 border-t-2 border-rule-2 transition-colors duration-200 hover:border-brand"
          >
            <div className="text-[15px] font-medium text-text mb-2">{title}</div>
            <p className="text-[13px] text-text-2 leading-[1.65]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
