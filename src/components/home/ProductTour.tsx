'use client';

import { useState } from 'react';
import AppScreen from '@/components/AppScreen';

const TABS = [
  { id: 'home', label: 'Home', shot: 'dashboard', tint: '#9EA3CF', title: 'Start the day with what needs you', text: 'Upcoming events, open decisions, follow-ups and the state of your fund, on one page built for the political director.', alt: 'Home page with up next, needs you, this week and PAC funds remaining' },
  { id: 'legislative', label: 'Legislative', shot: 'legislator-detail', tint: '#A9B9E4', title: 'Every legislator, one honest file', text: 'Stance, visit history, issues engaged and the next step, with the people who work for them.', alt: 'Legislator profile with current stance, next step, visits and issues' },
  { id: 'pipeline', label: 'Pipeline', shot: 'pipeline-board', tint: '#8ED0C8', title: 'Grow your bench on purpose', text: 'Move prospects from first conversation to candidate to elected, with cohorts and touchpoints along the way.', alt: 'Pipeline board with prospects in stage columns' },
  { id: 'volunteers', label: 'Volunteers', shot: 'event-detail', tint: '#C8AEDC', title: 'From signup to check-in', text: 'Shifts, open events and ticketed events, a public signup page for each, and check-in that works in the field.', alt: 'Event page with signup link, capacity and check-in button' },
  { id: 'pac', label: 'PAC', shot: 'pac-overview', tint: '#E6A2BC', title: 'Contributions with a paper trail', text: 'Requests, approvals, committee votes and account balances, with every decision recorded.', alt: 'PAC overview with open votes, accounts and recent requests' },
  { id: 'rollup', label: 'Rollup', shot: 'rollup', tint: '#9EA3CF', title: 'See the whole program', text: 'For councils with several locals: totals across organizations, without mixing anyone’s records.', alt: 'Rollup of legislative, volunteer, pipeline and PAC totals across organizations' },
] as const;

export default function ProductTour() {
  const [id, setId] = useState<string>('home');
  const tab = TABS.find((t) => t.id === id) ?? TABS[0];

  return (
    <section className="bg-[#0D1520] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 max-w-[620px]">
          <div className="mb-3 text-[11px] font-medium uppercase tracking-[1px] text-[#B0B8C4]">The platform</div>
          <h2 className="font-display font-light leading-[1.1] tracking-[-0.02em] text-white/95" style={{ fontSize: 'clamp(30px, 3.6vw, 46px)' }}>
            One place for the whole political program.
          </h2>
        </div>

        <div role="tablist" aria-label="Product tour" className="mb-8 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={t.id === id}
              onClick={() => setId(t.id)}
              className={`rounded-full border px-4 py-1.5 text-[13px] transition-colors ${
                t.id === id ? 'border-white/40 bg-white/10 text-white' : 'border-white/10 text-white/60 hover:border-white/25 hover:text-white/90'
              }`}
            >
              <span className="mr-2 inline-block h-[7px] w-[7px] rounded-full align-middle" style={{ background: t.tint }} />
              {t.label}
            </button>
          ))}
        </div>

        <div className="mb-6 max-w-[560px]" role="tabpanel">
          <h3 className="mb-1 text-[20px] font-medium text-white/95">{tab.title}</h3>
          <p className="text-[15px] leading-[1.7] text-white/60">{tab.text}</p>
        </div>

        <AppScreen name={tab.shot} theme="dark" alt={tab.alt} priority />
      </div>
    </section>
  );
}
