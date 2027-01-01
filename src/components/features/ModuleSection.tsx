import AppScreen from '@/components/AppScreen';

interface Feature {
  name: string;
  desc: string;
}

interface ModuleSectionProps {
  tag: string;
  tagBg: string;
  tagText: string;
  markerColor: string;
  title: string;
  intro: ReadonlyArray<string>;
  features: ReadonlyArray<Feature>;
  layout: 'stacked' | 'split';
  isLast?: boolean;
  screenshots?: ReadonlyArray<{ name: string; alt: string }>;
}

function FeatureItem({
  name,
  desc,
  markerColor,
}: {
  name: string;
  desc: string;
  markerColor: string;
}) {
  return (
    <div className="flex gap-3 items-start">
      <div
        className={`w-[6px] h-[6px] ${markerColor} flex-shrink-0 mt-[6px]`}
      />
      <div>
        <div className="text-[14px] font-medium text-text mb-1">{name}</div>
        <p className="text-[13px] text-text-2 leading-[1.65]">{desc}</p>
      </div>
    </div>
  );
}

function IntroParagraphs({ paras }: { paras: ReadonlyArray<string> }) {
  return (
    <div className="flex flex-col gap-4">
      {paras.map((p, i) => (
        <p key={i} className="text-[16px] text-text-2 leading-[1.7]">
          {p}
        </p>
      ))}
    </div>
  );
}

export default function ModuleSection({
  tag,
  tagBg,
  tagText,
  markerColor,
  title,
  intro,
  features,
  layout,
  isLast,
  screenshots,
}: ModuleSectionProps) {
  const sectionClass = [
    'pt-24 pb-20',
    isLast ? '' : 'border-b border-rule-2',
  ].join(' ');

  const tagEl = (
    <span
      className={`inline-block text-[10px] font-semibold tracking-[0.8px] uppercase px-[9px] py-[3px] rounded mb-4 ${tagBg} ${tagText}`}
    >
      {tag}
    </span>
  );

  const headingEl = (
    <h2
      className="font-display font-light leading-[1.1] tracking-[-0.01em] text-text"
      style={{ fontSize: 'clamp(30px, 3.5vw, 44px)' }}
    >
      {title}
    </h2>
  );

  const featureGrid = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
      {features.map((f) => (
        <FeatureItem
          key={f.name}
          name={f.name}
          desc={f.desc}
          markerColor={markerColor}
        />
      ))}
    </div>
  );

  const screenshotEl = screenshots && screenshots.length > 0 ? (
    <div className="mt-12 space-y-6">
      <AppScreen name={screenshots[0].name} alt={screenshots[0].alt} />
      {screenshots.length > 1 && (
        <div className={`grid grid-cols-1 gap-6 ${screenshots.length > 2 ? 'md:grid-cols-2' : ''}`}>
          {screenshots.slice(1).map((sh) => (
            <AppScreen key={sh.name} name={sh.name} alt={sh.alt} sizes={screenshots.length > 2 ? '(min-width: 768px) 560px, 100vw' : undefined} />
          ))}
        </div>
      )}
    </div>
  ) : null;

  if (layout === 'split') {
    return (
      <section className={sectionClass}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[80px] items-start mb-12">
          <div>
            {tagEl}
            {headingEl}
          </div>
          <IntroParagraphs paras={intro} />
        </div>
        {featureGrid}
        {screenshotEl}
      </section>
    );
  }

  return (
    <section className={sectionClass}>
      <div className="mb-8">
        {tagEl}
        {headingEl}
      </div>
      <div className="max-w-[640px] mb-12">
        <IntroParagraphs paras={intro} />
      </div>
      {featureGrid}
      {screenshotEl}
    </section>
  );
}
