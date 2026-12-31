const MODULES = [
  {
    variant: 'leg',
    tag: 'Legislative',
    tagBg: 'bg-[#EDE9FE]',
    tagText: 'text-leg',
    title: 'Legislative Engagement',
    desc: 'Track every legislator relationship — stance, visits, staff contacts, bill positions — with the reliability intelligence to know who keeps their word.',
    features: [
      'Legislator directory with stance tracking (Strong Ally → Strong Oppose)',
      'Visit logging with offline support — works from a phone in a capitol hallway',
      'Bill tracking with legislator positions and reliability scoring',
      'Staff contact management with discussion logging',
      'Lobby visit reports, legislator report cards — exportable as PDF',
      'CSV import/export for bulk legislator data management',
    ],
  },
  {
    variant: 'pac',
    tag: 'PAC',
    tagBg: 'bg-[#D1FAE5]',
    tagText: 'text-pac',
    title: 'PAC Administration',
    desc: 'The first purpose-built tool for union PAC operations. Structured contribution workflows, secure committee voting, and automated attorney notifications.',
    features: [
      'Candidate CRM with full contribution history',
      'Multi-level approval workflow: submit → review → committee vote → approved',
      'Configurable approval chains with dollar thresholds and custom roles',
      'Committee members vote via secure token link — no login required',
      'Automated attorney notification with full audit trail',
      'Expenditure account management with budget utilization tracking',
      'Board of Directors transaction reports with signature lines',
    ],
  },
  {
    variant: 'pipe',
    tag: 'Pipeline',
    tagBg: 'bg-[#FEF3C7]',
    tagText: 'text-pipe',
    title: 'Political Pipeline',
    desc: 'Candidate cultivation is a ten-year project. GroundGame gives it a home — from first meeting to election night to their first session as a legislator you\'ve already been tracking.',
    features: [
      'Visual kanban board: On Radar → Cultivating → Candidate → Elected',
      'Cohort management for organized cultivation programs',
      'Touchpoint logging with relationship strength tracking',
      'Graduation workflow: prospect wins election → record transfers to Legislative',
      'CSV import for bulk prospect management',
    ],
  },
  {
    variant: 'vol',
    tag: 'Volunteers',
    tagBg: 'bg-[#DBEAFE]',
    tagText: 'text-vol',
    title: 'Volunteer Campaigns',
    desc: 'From org-branded signup pages to geofenced lobby day check-in. The volunteer experience your members deserve, and the attendance data your political program needs.',
    features: [
      'Campaign management across events and programs',
      'Three event modes: volunteer shifts, general attendance, paid/ticketed',
      'Four check-in methods: geofenced, QR code, staff lookup, walk-in',
      'Offline check-in — works without internet at lobby day events',
      'Org-branded public signup pages with your logo and colors',
      'Email outreach with merge fields and templates',
      'Lobby experience auto-populates on member skills record',
    ],
  },
];

export default function ModulesSection() {
  return (
    <section id="modules" className="pt-24 pb-20 border-b border-rule-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[80px] items-end mb-14">
        <div>
          <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-[14px]">
            The Platform
          </div>
          <h2
            className="font-display font-light leading-[1.1] tracking-[-0.01em] text-text"
            style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
          >
            Four modules.
            <br />
            One political program.
          </h2>
        </div>
        <p className="text-[16px] text-text-2 leading-[1.7] max-w-[540px]">
          Every module shares a unified People CRM. A member who volunteers at
          a lobby day, gets cultivated as a pipeline prospect, and eventually
          sits on your PAC committee — that&apos;s one record, not three.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MODULES.map(({ variant, tag, tagBg, tagText, title, desc, features }) => (
          <div
            key={variant}
            className="bg-white border border-rule-2 rounded-xl p-7 transition-colors duration-200 hover:border-rule"
          >
            <span
              className={`inline-block text-[10px] font-semibold tracking-[0.8px] uppercase px-[9px] py-[3px] rounded mb-4 ${tagBg} ${tagText}`}
            >
              {tag}
            </span>
            <div className="font-display text-[20px] font-normal text-text mb-[10px]">
              {title}
            </div>
            <p className="text-[13px] text-text-2 leading-[1.6] mb-4 pb-4 border-b border-rule-2">
              {desc}
            </p>
            <ul className="flex flex-col gap-[6px]">
              {features.map((f) => (
                <li
                  key={f}
                  className="text-[12px] text-text-3 leading-[1.5] pl-3 relative before:content-['·'] before:absolute before:left-0 before:text-rule before:text-[16px] before:leading-none before:top-[1px]"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
