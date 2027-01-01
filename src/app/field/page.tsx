import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/pages/PageHero';
import TopicGrid from '@/components/pages/TopicGrid';
import { PhoneScreen } from '@/components/AppScreen';

export const metadata: Metadata = {
  title: 'Field and offline use | GroundGame',
  description: 'Log visits, check people in and approve requests from a phone, even with no signal.',
};

export default function FieldPage() {
  return (
    <>
      <PageHero
        eyebrow="In the field"
        title="Works where the signal doesn't."
        intro="Capitol hallways, union halls and parking lots do not have good reception. GroundGame saves what you record on your phone and sends it when you are back online."
      />

      <section className="bg-brand px-6 py-16 md:px-12">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-6 md:gap-10">
          <div className="w-[180px] md:w-[230px]"><PhoneScreen name="dashboard" alt="Home page on a phone" /></div>
          <div className="w-[180px] md:w-[230px]"><PhoneScreen name="legislator-detail" alt="A legislator record on a phone" /></div>
          <div className="w-[180px] md:w-[230px]"><PhoneScreen name="event-detail" alt="An event page on a phone" /></div>
          <div className="hidden w-[230px] md:block"><PhoneScreen name="pac-request" alt="A PAC request on a phone" /></div>
        </div>
      </section>

      <TopicGrid
        heading="What works with no signal"
        lead="Install GroundGame to your home screen while you are online. After that these are saved on the device first."
        topics={[
          { title: 'Visit logs', body: 'Record who attended, what you discussed and any change in stance. It is kept on your phone until it can be sent.' },
          { title: 'Event check-in', body: 'Look people up on the list you opened before you left, or register a walk-in. Check-ins wait on the device.' },
          { title: 'Pipeline touchpoints', body: 'Note a conversation with a prospect from wherever you are.' },
          { title: 'Drafts keep themselves', body: 'Partly finished visit logs are saved as you type, so a dropped connection or a closed tab does not lose your work.' },
        ]}
      />

      <TopicGrid
        heading="Syncing is automatic and safe"
        topics={[
          { title: 'Sends when you are back online', body: 'Open GroundGame and waiting items go up on their own, in the organization they were recorded in, even if you have since switched to another.' },
          { title: 'No duplicates', body: 'Each saved item carries its own key, so a retry never makes a second record.' },
          { title: 'Only the person who saved it', body: 'Waiting items are sent only by the sign-in of the person who recorded them.' },
          { title: 'Nothing disappears quietly', body: 'If the server refuses something, it stays in a list marked as needing attention, with the reason, instead of being dropped.' },
        ]}
      />

      <TopicGrid
        heading="Checking people in"
        topics={[
          { title: 'Self check-in near the venue', body: 'Volunteers can check themselves in when they are near the event location.' },
          { title: 'QR codes and lookup', body: 'Staff can scan a code or look someone up by name at the door.' },
          { title: 'Walk-ins', body: 'Register someone who was not on the list. They are added to the event when it syncs.' },
        ]}
      />

      <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-16">
        <p className="text-[16px] text-text-2 leading-[1.7] max-w-[640px] mb-6">Step by step, see <Link href="/support/volunteers/offline-check-in" className="underline">offline check-in</Link> in the help center.</p>
      </section>
    </>
  );
}
