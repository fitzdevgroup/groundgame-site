import FeaturesHero from '@/components/features/FeaturesHero';
import ModuleSection from '@/components/features/ModuleSection';
import PlatformCapabilities from '@/components/features/PlatformCapabilities';

const LEGISLATIVE = {
  tag: 'Legislative',
  tagBg: 'bg-[#EDE9FE]',
  tagText: 'text-leg',
  markerColor: 'bg-leg',
  title: 'Legislative Engagement',
  intro: [
    "Your legislative program lives in relationships: who owes you a vote, who's wavering, who said one thing in the office and did another on the floor. Most unions track that across spreadsheets, inboxes, and the political director's memory. When that person leaves, the relationships leave with them.",
    "The Legislative module keeps the whole picture in one place. Every legislator, their staff, where they stand on your issues, and how they've actually voted when it counted. Log a visit from a capitol hallway on your phone, pull a report card before your next lobby day, and hand off a clean file when someone new takes over.",
  ],
  features: [
    {
      name: 'Legislator Directory',
      desc: 'Track every legislator with stance ratings from Strong Ally to Strong Oppose. Sort, filter, and search across your full legislative universe.',
    },
    {
      name: 'Visit Logging',
      desc: 'Log visits from your phone, even without internet. Auto-saves drafts. Capture who attended, which issues were discussed, and any stance changes.',
    },
    {
      name: 'Staff Contact Management',
      desc: 'Track Chiefs of Staff, schedulers, legislative aides, and other staff. Log discussions and associate staff with visit records.',
    },
    {
      name: 'Bill Tracking',
      desc: "Track legislator positions on bills with stated, predicted, and actual votes. See who keeps their word with reliability scoring.",
    },
    {
      name: 'Lobby Reports',
      desc: 'Generate professional PDF reports after lobby days. Legislator report cards show engagement history, stance trajectory, and reliability.',
    },
    {
      name: 'Offline Support',
      desc: "Install GroundGame on your phone. Log visits from a capitol hallway with no signal. Everything syncs when you're back online.",
    },
  ],
} as const;

const PAC = {
  tag: 'PAC',
  tagBg: 'bg-[#D1FAE5]',
  tagText: 'text-pac',
  markerColor: 'bg-pac',
  title: 'PAC Administration',
  intro: [
    "A PAC contribution should be a decision, not an email thread. Most committees run on reply-all: someone proposes a check, a few people weigh in, the treasurer loses track of who approved what, and the attorney finds out after the money's already moved.",
    "The PAC module turns that into a workflow. Requests move through defined stages, committee members vote on a secure link without needing an account, dollar thresholds decide when a full vote or a sign-off is required, and your attorney is notified automatically when a contribution clears. Every decision is recorded, who voted, when, and for how much, so the audit trail builds itself.",
  ],
  features: [
    {
      name: 'Candidate Management',
      desc: 'Full CRM for endorsed candidates with contribution history, contact info, and election tracking.',
    },
    {
      name: 'Contribution Workflow',
      desc: 'Structured request flow: submitted, under review, committee vote, approved. No more reply-all email chains.',
    },
    {
      name: 'Multi-Level Approval',
      desc: 'Configure up to 5 approval levels with dollar thresholds. Committee votes, sign-offs, and custom roles (Chair, Treasurer, Secretary).',
    },
    {
      name: 'Committee Voting',
      desc: 'Committee members vote via secure token link. No login required. Tied vote handling with deny, revote, or escalate options.',
    },
    {
      name: 'Attorney Notifications',
      desc: 'Automatic attorney notification when a contribution is fully approved. Complete audit trail for compliance.',
    },
    {
      name: 'Financial Reporting',
      desc: 'Expenditure account tracking with budget utilization. Board of Directors transaction reports with signature lines. PDF export for board meetings.',
    },
  ],
} as const;

const PIPELINE = {
  tag: 'Pipeline',
  tagBg: 'bg-[#FEF3C7]',
  tagText: 'text-pipe',
  markerColor: 'bg-pipe',
  title: 'Political Pipeline',
  intro: [
    "Good candidates don't show up at the filing deadline. They get cultivated for years: the shop steward who runs for school board, the member you pegged as a future assembly candidate before anyone else did. That work usually lives in one organizer's head and disappears when they move on.",
    "The Pipeline module makes cultivation visible. Move prospects across a board from first contact to elected, group them into cohorts, and log every touch so the relationship survives staff turnover. When a prospect wins, their entire history follows them into the Legislative module. Nothing gets re-entered, nothing gets lost.",
  ],
  features: [
    {
      name: 'Visual Kanban Board',
      desc: 'Drag-and-drop prospects through stages: On Radar, Cultivating, Candidate, Elected. See your full pipeline at a glance.',
    },
    {
      name: 'Cohort Management',
      desc: 'Organize prospects into cultivation programs: Women in Politics, Next Gen Leaders, Labor Bench. Track cohort engagement over time.',
    },
    {
      name: 'Touchpoint Logging',
      desc: 'Record every meeting, call, and interaction. Track relationship strength and set next actions.',
    },
    {
      name: 'Graduation Workflow',
      desc: 'When a prospect wins election, their entire cultivation history transfers to the Legislative module. Years of relationship data preserved.',
    },
    {
      name: 'Candidate Pipeline Bridge',
      desc: 'Prospects who become candidates flow into PAC tracking. No duplicate data entry.',
    },
  ],
} as const;

const VOLUNTEERS = {
  tag: 'Volunteers',
  tagBg: 'bg-[#DBEAFE]',
  tagText: 'text-vol',
  markerColor: 'bg-vol',
  title: 'Volunteer Campaigns',
  intro: [
    "Turnout is the hardest part of political work to systematize. A phone bank, a rally, a fundraiser, and a door-knock are four different animals, and most tools handle one of them well and the rest badly.",
    "The Volunteers module runs all four. Set up an event as a shift, an open attendance, or a paid ticket; check people in by QR code, geofence, or a staff lookup at the door; and keep it working when the venue has no signal. Every attendee ties back to the same person record you use everywhere else in the platform.",
  ],
  features: [
    {
      name: 'Campaign Management',
      desc: 'Organize volunteer efforts across multiple events and programs. Track participation and engagement metrics.',
    },
    {
      name: 'Flexible Events',
      desc: 'Three modes: volunteer shifts (phone banks, canvassing), general attendance (rallies, town halls), and paid or ticketed events (fundraisers, galas).',
    },
    {
      name: 'Smart Check-In',
      desc: 'Four methods: geofenced self-check-in, QR code scan, staff lookup, and walk-in registration. Works offline for events without reliable internet.',
    },
    {
      name: 'Branded Signup Pages',
      desc: 'Every event gets an org-branded public page with your logo, colors, and messaging. Share a single link for RSVPs.',
    },
    {
      name: 'Email Outreach',
      desc: 'Send targeted outreach to volunteers with merge fields and templates. Track delivery and engagement.',
    },
  ],
} as const;

export default function FeaturesPage() {
  return (
    <>
      <FeaturesHero />
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <ModuleSection
          {...LEGISLATIVE}
          layout="stacked"
          screenshot="/screenshots/legislative-list.png"
          screenshotAlt="Legislative directory showing legislators with stance ratings from Strong Ally to Strong Oppose, with filter tabs and sortable columns"
        />
        <ModuleSection
          {...PAC}
          layout="split"
          screenshot="/screenshots/pac-contributions.png"
          screenshotAlt="PAC contribution workflow showing requests with New, Under Review, In Committee, and Approved status badges"
        />
        <ModuleSection
          {...PIPELINE}
          layout="stacked"
          screenshot="/screenshots/pipeline-kanban.png"
          screenshotAlt="Pipeline kanban board with prospects organized in On Radar, Cultivating, Candidate, and Elected columns"
        />
        <ModuleSection {...VOLUNTEERS} layout="split" />
        <PlatformCapabilities />
      </div>
    </>
  );
}
