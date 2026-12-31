const TRUST_ITEMS = [
  'State & Local Unions',
  'State Federations',
  'Central Labor Councils',
  'Advocacy Organizations',
  'Political Action Committees',
];

export default function TrustBar() {
  return (
    <div className="bg-brand-light border-t border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-5 flex flex-wrap items-center gap-4 md:gap-10">
        <span className="text-[11px] font-medium tracking-[0.8px] uppercase text-[#B0B8C4] whitespace-nowrap flex-shrink-0">
          Designed for
        </span>
        <div className="flex flex-wrap gap-8">
          {TRUST_ITEMS.map((item) => (
            <div key={item} className="flex items-center gap-[7px]">
              <div className="w-[5px] h-[5px] rounded-full bg-white/20 flex-shrink-0" />
              <span className="text-[12px] text-[#B0B8C4]">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
