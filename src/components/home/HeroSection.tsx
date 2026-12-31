import EarlyAccessForm from '@/components/EarlyAccessForm';

const MODULE_DOTS = [
  { color: '#7C3AED', label: 'Legislative Engagement' },
  { color: '#D97706', label: 'Political Pipeline' },
  { color: '#2563EB', label: 'Volunteer Campaigns' },
  { color: '#059669', label: 'PAC Administration' },
];

export default function HeroSection() {
  return (
    <div className="bg-brand">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-[140px] pb-[100px] grid grid-cols-1 md:grid-cols-[1fr_420px] gap-12 md:gap-[80px] items-center min-h-screen">
        {/* Left: content */}
        <div>
          <span className="inline-block text-[11px] font-medium tracking-[1.2px] uppercase text-[#B0B8C4] mb-5">
            Political Operations Platform · Private Beta
          </span>

          <h1
            className="font-display font-light leading-[1.06] tracking-[-0.02em] text-white/95 mb-7"
            style={{ fontSize: 'clamp(42px, 5vw, 68px)' }}
          >
            The spreadsheet holding
            <br />
            your lobby day together
            <br />
            <em className="italic text-[#8A95A5]">is going to fail you.</em>
          </h1>

          <p className="text-[17px] text-white/55 leading-[1.7] max-w-[460px] mb-12">
            GroundGame is purpose-built political operations software for labor
            unions.{' '}
            <strong className="text-white/85 font-medium">
              Legislative engagement, PAC administration, candidate pipeline,
              and volunteer coordination
            </strong>{' '}
            — in one platform that understands how political departments
            actually work.
          </p>

          <div className="flex flex-wrap gap-6">
            {MODULE_DOTS.map(({ color, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: color }}
                />
                <span className="text-[13px] text-[#B0B8C4]">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form card */}
        <div id="request" className="bg-paper rounded-2xl px-8 py-9">
          <div className="text-[11px] font-medium tracking-[0.8px] uppercase text-text-3 mb-2">
            Request Early Access
          </div>
          <h2 className="font-display text-[26px] font-normal leading-[1.15] text-text mb-2">
            Join the beta.
          </h2>
          <p className="text-[13px] text-text-3 leading-[1.6] mb-7 pb-6 border-b border-rule-2">
            GroundGame is in private beta with a small group of labor political
            programs. Tell us about your organization and we&apos;ll be in
            touch.
          </p>

          <EarlyAccessForm variant="light" />
        </div>
      </div>
    </div>
  );
}
