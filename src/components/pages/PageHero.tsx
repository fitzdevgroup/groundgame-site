export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <div className="border-b border-rule-2">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-[100px] pb-16">
        <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-4">{eyebrow}</div>
        <h1 className="font-display font-light leading-[1.06] tracking-[-0.02em] text-text mb-6 max-w-[820px]" style={{ fontSize: 'clamp(36px, 4.8vw, 58px)' }}>
          {title}
        </h1>
        <p className="text-[17px] text-text-2 leading-[1.7] max-w-[620px]">{intro}</p>
      </div>
    </div>
  );
}
