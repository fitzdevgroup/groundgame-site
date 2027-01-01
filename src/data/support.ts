export interface Article {
  slug: string;
  title: string;
  summary: string;
}

export interface Category {
  slug: string;
  name: string;
  color: string;
  articles: Article[];
}

export const categories: Category[] = [
  {
    slug: 'getting-started',
    name: 'Getting Started',
    color: '#D97706',
    articles: [
      {
        slug: 'creating-your-account',
        title: 'Creating Your Account',
        summary: 'How to activate your account from an admin invite and set your password.',
      },
      {
        slug: 'understanding-the-dashboard',
        title: 'Understanding the Dashboard',
        summary: 'What you see on first login: module cards, recent activity, and quick-action buttons.',
      },
      {
        slug: 'navigating-modules',
        title: 'Navigating Modules',
        summary: 'How to move between modules using the top nav, and how to use global search with Cmd+K.',
      },
      {
        slug: 'your-first-visit-log',
        title: 'Logging Your First Visit',
        summary: 'Step-by-step: log a legislative visit from selecting a legislator to saving the record.',
      },
      {
        slug: 'inviting-team-members',
        title: 'Inviting Team Members',
        summary: 'How admins invite users, assign roles, and manage pending invitations.',
      },
      {
        slug: 'setting-up-your-organization',
        title: 'Setting Up Your Organization',
        summary: 'A first-week checklist for administrators: people, data, approvals and security.',
      },
      {
        slug: 'letting-people-join',
        title: 'Letting People Join With a Code or Work Email',
        summary: 'Turn on joining, create a code, verify an email domain and approve requests.',
      },
    ],
  },
  {
    slug: 'legislative',
    name: 'Legislative Module',
    color: '#5B21B6',
    articles: [
      {
        slug: 'adding-legislators',
        title: 'Adding Legislators',
        summary: 'Add legislators manually or import from CSV. Includes stance ratings and field reference.',
      },
      {
        slug: 'stance-ratings',
        title: 'Understanding Stance Ratings',
        summary: 'How the seven-point stance scale works and where ratings appear across the platform.',
      },
      {
        slug: 'logging-a-visit',
        title: 'Logging a Visit',
        summary: 'Record who attended, issues discussed, and any stance changes from a visit.',
      },
      {
        slug: 'managing-staff-contacts',
        title: 'Managing Staff Contacts',
        summary: 'Add and manage legislative staff contacts on a legislator profile.',
      },
      {
        slug: 'tracking-bills',
        title: 'Tracking Bills and Positions',
        summary: 'Record stated, predicted, and actual bill positions and review reliability scoring.',
      },
      {
        slug: 'running-lobby-reports',
        title: 'Running Lobby Reports',
        summary: 'Generate and export PDF lobby visit reports for lobby days.',
      },
      {
        slug: 'legislator-report-cards',
        title: 'Exporting Legislator Report Cards',
        summary: 'Generate report cards showing engagement history, stance trajectory, and bill reliability.',
      },
    ],
  },
  {
    slug: 'pipeline',
    name: 'Pipeline Module',
    color: '#B45309',
    articles: [
      {
        slug: 'adding-prospects',
        title: 'Adding Prospects to the Pipeline',
        summary: 'Add a new prospect manually, from an existing legislator record, or from scratch.',
      },
      {
        slug: 'using-the-kanban',
        title: 'Using the Kanban Board',
        summary: 'Drag and drop prospects through stages: On Radar, Cultivating, Candidate, Elected.',
      },
      {
        slug: 'logging-touchpoints',
        title: 'Logging Touchpoints',
        summary: 'Record meetings, calls, and emails on a prospect profile to build relationship history.',
      },
      {
        slug: 'managing-cohorts',
        title: 'Managing Cohorts',
        summary: 'Group prospects into cultivation programs and filter the kanban by cohort.',
      },
      {
        slug: 'graduating-a-prospect',
        title: 'Graduating a Prospect to Legislator',
        summary: 'When a prospect wins election, graduate them to create a legislator record with full history.',
      },
      {
        slug: 'importing-prospects',
        title: 'Importing Prospects from CSV',
        summary: 'Upload a CSV of prospects, map fields, and confirm the import.',
      },
    ],
  },
  {
    slug: 'pac',
    name: 'PAC Module',
    color: '#047857',
    articles: [
      {
        slug: 'adding-candidates',
        title: 'Adding Candidates',
        summary: 'Add a PAC candidate manually or from an existing pipeline prospect or legislator record.',
      },
      {
        slug: 'submitting-contribution',
        title: 'Submitting a Contribution Request',
        summary: 'How to submit a contribution request and track its status through the approval workflow.',
      },
      {
        slug: 'approval-workflow',
        title: 'How the Approval Workflow Works',
        summary: 'Understand the stages a contribution request moves through from submission to attorney notification.',
      },
      {
        slug: 'committee-voting',
        title: 'Committee Voting',
        summary: 'How committee members vote on contribution requests via a secure link without logging in.',
      },
      {
        slug: 'expenditure-accounts',
        title: 'Managing Expenditure Accounts',
        summary: 'Set up and manage expenditure accounts to track budget utilization in the PAC module.',
      },
      {
        slug: 'pac-financial-reports',
        title: 'Running PAC Financial Reports',
        summary: 'Generate PAC dashboard summaries and formal board transaction reports with signature lines.',
      },
      {
        slug: 'attorney-notifications',
        title: 'Attorney Notifications',
        summary: 'How and when the system notifies your designated attorney of approved contributions.',
      },
    ],
  },
  {
    slug: 'volunteers',
    name: 'Volunteers Module',
    color: '#1D4ED8',
    articles: [
      {
        slug: 'creating-a-campaign',
        title: 'Creating a Campaign',
        summary: 'Set up a campaign to group related volunteer events together under one program.',
      },
      {
        slug: 'creating-events',
        title: 'Creating Events',
        summary: 'Create volunteer, attendance, or paid events with the right settings for each type.',
      },
      {
        slug: 'setting-up-check-in',
        title: 'Setting Up Event Check-In',
        summary: 'Configure geofenced, QR code, staff lookup, or walk-in check-in methods for an event.',
      },
      {
        slug: 'offline-check-in',
        title: 'Offline Check-In at Events',
        summary: 'How to use GroundGame as an offline check-in tool at venues with no signal.',
      },
      {
        slug: 'sending-outreach',
        title: 'Sending Outreach Emails',
        summary: 'Send targeted emails to volunteers with merge fields and track delivery status.',
      },
      {
        slug: 'managing-volunteers',
        title: 'Managing Volunteer Records',
        summary: 'View and filter participant history across campaigns, events, and dates.',
      },
    ],
  },
  {
    slug: 'imports',
    name: 'Imports & Exports',
    color: '#7A7670',
    articles: [
      {
        slug: 'importing-legislators',
        title: 'Importing Legislators from CSV',
        summary: 'Download the legislator template, fill it in, and import into the Legislative module.',
      },
      {
        slug: 'importing-prospects',
        title: 'Importing Prospects from CSV',
        summary: 'Download the prospect template, fill it in, and import into the Pipeline module.',
      },
      {
        slug: 'importing-candidates',
        title: 'Importing Candidates from CSV',
        summary: 'Download the candidate template, fill it in, and import into the PAC module.',
      },
      {
        slug: 'importing-volunteers',
        title: 'Importing Volunteers from CSV',
        summary: 'Download the volunteer template, fill it in, and import into the Volunteers module.',
      },
      {
        slug: 'importing-staff-contacts',
        title: 'Importing Staff Contacts',
        summary: 'Import staff contacts in bulk and associate them with existing legislators.',
      },
      {
        slug: 'field-values',
        title: 'Understanding Field Values',
        summary: 'Valid values for stance, party, chamber, pipeline stage, and event type fields.',
      },
      {
        slug: 'downloading-templates',
        title: 'Downloading Template Files',
        summary: 'Where to find CSV templates and how to fill them in correctly.',
      },
      {
        slug: 'exporting-data',
        title: 'Exporting Data as CSV',
        summary: 'Export any list view as a CSV with your current filters and sort order applied.',
      },
    ],
  },
  {
    slug: 'admin',
    name: 'Administration',
    color: '#1A2535',
    articles: [
      {
        slug: 'managing-users',
        title: 'Managing Users and Roles',
        summary: 'Invite users, change roles, and deactivate accounts in Settings.',
      },
      {
        slug: 'understanding-permissions',
        title: 'Understanding Permissions',
        summary: 'How role-based permissions work and how to customize them per user.',
      },
      {
        slug: 'organization-settings',
        title: 'Organization Settings',
        summary: 'Update your org name, contact info, logo, and timezone.',
      },
      {
        slug: 'module-settings',
        title: 'Module Settings',
        summary: 'Configure PAC approval levels, legislative preferences, and volunteer check-in defaults.',
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getArticleBySlug(
  categorySlug: string,
  articleSlug: string
): { category: Category; article: Article } | undefined {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return undefined;
  const article = category.articles.find((a) => a.slug === articleSlug);
  if (!article) return undefined;
  return { category, article };
}

export function getAllArticles(): Array<{ category: Category; article: Article }> {
  return categories.flatMap((c) => c.articles.map((a) => ({ category: c, article: a })));
}
