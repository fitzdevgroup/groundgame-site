const PAIN_ITEMS = [
  {
    color: 'bg-leg',
    q: 'Where does your legislator relationship data actually live?',
    a: 'Stance history, visit logs, staff contact notes — scattered across personal spreadsheets, email threads, and the institutional memory of whoever\'s been in the job longest. When that person leaves, it goes with them.',
  },
  {
    color: 'bg-pac',
    q: 'How does your PAC committee actually vote on contributions?',
    a: "Reply-all email chains. SharePoint documents nobody can find. PDFs signed and scanned. If your attorney notification process involves forwarding an email and hoping, you're not alone.",
  },
  {
    color: 'bg-pipe',
    q: 'What happens to your pipeline when a candidate wins?',
    a: "Years of cultivation work — meetings logged, relationships built, assessments written — lives in a spreadsheet that doesn't talk to your legislative tracking system. Starting over every cycle costs you.",
  },
];

export default function PainSection() {
  return (
    <section className="pt-24 pb-20 border-b border-rule-2">
      <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-[14px]">
        The Problem
      </div>
      <h2
        className="font-display font-light leading-[1.1] tracking-[-0.01em] text-text mb-5"
        style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
      >
        Your political program is more sophisticated
        <br className="hidden md:block" />
        than your tools.
      </h2>
      <p className="text-[16px] text-text-2 leading-[1.7] max-w-[540px] mb-14">
        Unions have been running serious political operations for decades — but
        the software catching up to that work has mostly been built for
        campaigns or corporations, not for the way unions actually operate.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 border border-rule-2 rounded-xl overflow-hidden">
        {PAIN_ITEMS.map(({ color, q, a }, i) => (
          <div
            key={i}
            className={[
              'px-7 py-8 bg-white',
              i < PAIN_ITEMS.length - 1
                ? 'border-b border-rule-2 md:border-b-0 md:border-r md:border-rule-2'
                : '',
            ].join(' ')}
          >
            <div className={`w-7 h-0.5 rounded-sm ${color} mb-[18px]`} />
            <div className="text-[14px] font-medium text-text mb-[10px] leading-[1.4]">
              {q}
            </div>
            <p className="text-[13px] text-text-2 leading-[1.65]">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
