import { PhoneScreen } from '@/components/AppScreen';

const POINTS = [
  ['Log a visit from a hallway', 'Visit logging keeps drafts and works with no signal, then syncs when you are back online.'],
  ['Check people in at the door', 'Geofenced self check-in, QR codes, staff lookup and walk-ins, with offline support for venues that have no reception.'],
  ['Approve from your phone', 'PAC requests and votes are readable and actionable on a small screen, with the full history one tap away.'],
];

export default function FieldBand() {
  return (
    <section className="bg-brand px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 md:grid-cols-[1fr_auto] md:gap-20">
        <div>
          <div className="mb-3 text-[11px] font-medium uppercase tracking-[1px] text-[#B0B8C4]">In the field</div>
          <h2 className="mb-10 max-w-[520px] font-display font-light leading-[1.1] tracking-[-0.02em] text-white/95" style={{ fontSize: 'clamp(30px, 3.6vw, 46px)' }}>
            Built for lobby days, phone banks and hallways.
          </h2>
          <dl className="max-w-[520px] space-y-6">
            {POINTS.map(([t, d]) => (
              <div key={t}>
                <dt className="text-[16px] font-medium text-white/90">{t}</dt>
                <dd className="mt-1 text-[14px] leading-[1.7] text-white/55">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex justify-center gap-5">
          <div className="w-[190px] md:w-[230px]"><PhoneScreen name="dashboard" alt="Home page on a phone" /></div>
          <div className="mt-10 w-[190px] md:w-[230px]"><PhoneScreen name="event-detail" alt="Event page on a phone" /></div>
        </div>
      </div>
    </section>
  );
}
