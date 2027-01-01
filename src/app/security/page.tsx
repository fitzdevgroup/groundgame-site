import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/pages/PageHero';
import TopicGrid from '@/components/pages/TopicGrid';

export const metadata: Metadata = {
  title: 'Security and data separation | GroundGame',
  description: 'How GroundGame keeps each organization\'s political data separate, who can see what, and how sign-in is protected.',
};

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Your political data stays yours, and stays separate."
        intro="Political operations hold sensitive information: who supports you, who opposes you, what you plan to give and to whom. This page says plainly how GroundGame protects it and where it stops."
      />

      <TopicGrid
        heading="Data separation"
        lead="Every organization is its own tenant. Records belong to one organization, and the server decides what a signed-in person can reach."
        topics={[
          { title: 'One organization, one set of records', body: 'Every record carries its organization, and every query is limited to the organization you are working in. Nobody has to remember to add a filter; it is applied for them.' },
          { title: 'Other organizations\' IDs are refused', body: 'Sending the ID of a record from another organization does nothing. Checks that a legislator, user or record exists look only inside your organization.' },
          { title: 'Switching organizations is checked', body: 'People who belong to more than one organization switch between them on purpose, and the server confirms an active membership each time.' },
          { title: 'Roll-ups show totals, not records', body: 'A parent organization can see totals from the organizations under it, such as visits and event check-ins. It cannot open their people, notes or contributions.' },
        ]}
      />

      <TopicGrid
        heading="Who can see what"
        lead="Permissions are enforced by the server, not only hidden on screen."
        topics={[
          { title: 'Four roles', body: 'Administrator, political staff, PAC committee member and read only. Each starts from sensible defaults for the work it does.' },
          { title: 'Exceptions per person', body: 'An administrator can allow or deny a single permission for one person without changing their role.' },
          { title: 'Search respects permissions', body: 'Search only returns sections the person may open, and leaves out modules the organization has not switched on.' },
          { title: 'PAC approvals follow the chain', body: 'A contribution is approved by the staff limit or the approval chain you set up, never twice, and every decision is recorded with who and when.' },
        ]}
      />

      <TopicGrid
        heading="Signing in"
        topics={[
          { title: 'Strong passwords', body: 'At least 12 characters with upper and lower case, a number and a symbol.' },
          { title: 'Two-step sign-in', body: 'Optional for everyone with an authenticator app, and an administrator can require it for the whole organization.' },
          { title: 'Limits on guessing', body: 'Repeated wrong passwords lock that address out for a few minutes, and login takes the same time whether or not the email exists.' },
          { title: 'Sessions expire', body: 'Sign-ins last at most 30 days. Changing or resetting a password signs out the person\'s other sessions. The sign-in itself is kept in a cookie that page scripts cannot read.' },
          { title: 'Joining is confirmed', body: 'People who join with a code or a work email must confirm their email first. An organization proves it owns an email domain with a DNS record, and shared providers like Gmail are not allowed.' },
          { title: 'Links that carry access', body: 'Invitations, committee vote links and check-in links are long random values that expire or are used once.' },
        ]}
      />

      <TopicGrid
        heading="How we look after the platform"
        topics={[
          { title: 'Security review and regression tests', body: 'A full security review in December 2026 tried attacks as an outsider, as each role, and as an administrator of a different organization. Every problem it found was fixed and has a test that fails if it comes back.' },
          { title: 'Routes cannot ship unguarded', body: 'A test fails whenever a new route is added without a permission or role check.' },
          { title: 'Dependencies are audited', body: 'Both the server and the web app are checked for known vulnerabilities before each release.' },
          { title: 'Support access is narrow', body: 'When GroundGame staff help with your account, the session is limited to that one organization, expires, and is recorded in an audit log. Platform staff sign in with a password and an authenticator.' },
          { title: 'Exports are safe to open', body: 'Spreadsheet exports defuse formulas, and reports escape what people typed.' },
        ]}
      />

      <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-16">
        <h2 className="font-display font-light text-text mb-3" style={{ fontSize: 'clamp(26px, 3vw, 36px)' }}>Questions for your IT or legal team</h2>
        <p className="text-[16px] text-text-2 leading-[1.7] max-w-[640px] mb-6">
          We are happy to answer a security questionnaire or walk your team through how the data is separated. Tell us what your organization needs to see.
        </p>
        <Link href="/contact" className="inline-block rounded-[6px] bg-[#545A8C] px-5 py-3 text-[14px] font-medium text-white no-underline hover:bg-[#474D7A]">Talk to us</Link>
      </section>
    </>
  );
}
