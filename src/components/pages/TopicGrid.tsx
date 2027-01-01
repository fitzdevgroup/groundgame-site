export type Topic = { title: string; body: string };

export default function TopicGrid({ heading, lead, topics }: { heading: string; lead?: string; topics: Topic[] }) {
  return (
    <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-16 border-b border-rule-2 last:border-0">
      <h2 className="font-display font-light tracking-[-0.01em] text-text mb-3" style={{ fontSize: 'clamp(26px, 3vw, 36px)' }}>{heading}</h2>
      {lead && <p className="text-[16px] text-text-2 leading-[1.7] max-w-[640px] mb-8">{lead}</p>}
      <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-8 mt-8">
        {topics.map((t) => (
          <div key={t.title}>
            <dt className="text-[16px] font-medium text-text mb-1">{t.title}</dt>
            <dd className="text-[15px] text-text-2 leading-[1.7]">{t.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
