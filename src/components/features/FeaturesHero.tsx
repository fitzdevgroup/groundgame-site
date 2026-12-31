export default function FeaturesHero() {
  return (
    <div className="border-b border-rule-2">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-[100px] pb-16">
        <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-4">
          Platform Features
        </div>
        <h1
          className="font-display font-light leading-[1.06] tracking-[-0.02em] text-text mb-6"
          style={{ fontSize: 'clamp(38px, 5vw, 62px)' }}
        >
          Everything your political program needs.{' '}
          Nothing it doesn&apos;t.
        </h1>
        <p className="text-[17px] text-text-2 leading-[1.7] max-w-[560px]">
          Four integrated modules built specifically for how labor unions run
          political operations.
        </p>
      </div>
    </div>
  );
}
