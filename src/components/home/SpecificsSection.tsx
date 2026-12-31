const SPECS = [
  {
    title: 'Multi-tenant data isolation',
    text: "Every organization's data is completely isolated. Your legislator relationships, PAC records, and candidate pipeline are never visible to another org — not even your parent organization unless you grant access.",
  },
  {
    title: 'Parent org hierarchy',
    text: 'State councils and international staff can have read access across locals with a single login. Locals maintain full control of their own data. No shared passwords, no Excel exports.',
  },
  {
    title: 'Offline-first field tools',
    text: "Visit logging and event check-in are built as Progressive Web Apps. Install GroundGame on your phone, log visits from a capitol hallway, and everything syncs when you're back online.",
  },
  {
    title: 'Role-based access control',
    text: 'Five distinct roles from Admin down to Read Only, with 50+ granular permission keys and per-user overrides. PAC committee members see only the votes they\'re authorized to cast.',
  },
  {
    title: 'Global search',
    text: 'Press Cmd+K from anywhere to search across people, legislators, prospects, candidates, and events. One search bar to find anything in your political program.',
  },
  {
    title: 'Full audit trail',
    text: 'Every PAC contribution decision, committee vote, and financial action is logged with timestamp, user, and IP. When your attorney asks for documentation, it\'s already there. Platform administrators can impersonate any user for support — with mandatory reason logging and automatic 2-hour session expiry.',
  },
];

export default function SpecificsSection() {
  return (
    <section id="who" className="pt-24 pb-20 border-b border-rule-2">
      <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-[14px]">
        The Details That Matter
      </div>
      <h2
        className="font-display font-light leading-[1.1] tracking-[-0.01em] text-text"
        style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
      >
        Built with political operations
        <br className="hidden md:block" />
        in mind from day one.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">
        {SPECS.map(({ title, text }) => (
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
