'use client';

import { useState } from 'react';
import Link from 'next/link';

type PainId = 'A' | 'B' | 'C' | 'D' | 'E';
type OrgTypeId = 'local' | 'state-council' | 'clc' | 'advocacy';
type OrgSizeId = 'small' | 'medium' | 'large' | 'xlarge';
type LegAnswer = 'team' | 'shared' | 'none';
type PipeAnswer = 'active' | 'starting' | 'no';
type PacAnswer = 'active' | 'building' | 'no';
type ModuleKey = 'vol' | 'leg' | 'pipe' | 'pac';
type Step = 1 | 2 | 3 | 4 | 5 | 6 | 'results';

const PAIN_OPTIONS: Array<{ id: PainId; label: string; desc: string }> = [
  { id: 'A', label: 'Volunteer event logistics', desc: 'Signups, check-in, and attendance tracking' },
  { id: 'B', label: 'Legislator relationship tracking', desc: 'Visit notes, stances, and issue engagement' },
  { id: 'C', label: 'Candidate pipeline and bench development', desc: 'Cultivating future allies over election cycles' },
  { id: 'D', label: 'PAC fund administration', desc: 'Requests, committee votes, attorney notifications' },
  { id: 'E', label: 'Everything lives in spreadsheets', desc: 'No centralized system for political operations' },
];

const ORG_TYPE_OPTIONS: Array<{ id: OrgTypeId; label: string }> = [
  { id: 'local', label: 'Union Local' },
  { id: 'state-council', label: 'State Council or Federation' },
  { id: 'clc', label: 'Central Labor Council' },
  { id: 'advocacy', label: 'Advocacy Nonprofit' },
];

const ORG_SIZE_OPTIONS: Array<{ id: OrgSizeId; label: string; multiplier: number }> = [
  { id: 'small', label: 'Under 1,000 members', multiplier: 0.8 },
  { id: 'medium', label: '1,000 - 10,000 members', multiplier: 1.0 },
  { id: 'large', label: '10,000 - 50,000 members', multiplier: 1.35 },
  { id: 'xlarge', label: '50,000+ members', multiplier: 1.75 },
];

const LEG_OPTIONS: Array<{ value: LegAnswer; label: string }> = [
  { value: 'team', label: 'Yes - dedicated staff or team' },
  { value: 'shared', label: "It's part of someone's broader role" },
  { value: 'none', label: 'No dedicated legislative staff' },
];

const PIPE_OPTIONS: Array<{ value: PipeAnswer; label: string }> = [
  { value: 'active', label: 'Yes - we actively develop prospects' },
  { value: 'starting', label: 'We want to start' },
  { value: 'no', label: 'Not part of our mission' },
];

const PAC_OPTIONS: Array<{ value: PacAnswer; label: string }> = [
  { value: 'active', label: 'Yes - active fund with a committee' },
  { value: 'building', label: "We're setting one up" },
  { value: 'no', label: 'No' },
];

const MODULE_ORDER: ModuleKey[] = ['vol', 'leg', 'pipe', 'pac'];

const BASE_PRICES: Record<ModuleKey, number> = {
  vol: 5000,
  leg: 4500,
  pipe: 3500,
  pac: 5000,
};

const MODULE_COLORS: Record<ModuleKey, string> = {
  vol: '#1D4ED8',
  leg: '#5B21B6',
  pipe: '#B45309',
  pac: '#047857',
};

const MODULE_NAMES: Record<ModuleKey, string> = {
  vol: 'Volunteers',
  leg: 'Legislative Engagement',
  pipe: 'Political Pipeline',
  pac: 'PAC Administration',
};

const MODULE_FEATURES: Record<ModuleKey, string[]> = {
  vol: ['Campaign Management', 'Flexible Events', 'Smart Check-In', 'Branded Signup Pages', 'Email Outreach'],
  leg: ['Legislator Directory', 'Visit Logging', 'Staff Contact Management', 'Bill Tracking', 'Lobby Reports', 'Offline Support'],
  pipe: ['Visual Kanban Board', 'Cohort Management', 'Touchpoint Logging', 'Graduation Workflow', 'Candidate Pipeline Bridge'],
  pac: ['Candidate Management', 'Contribution Workflow', 'Multi-Level Approval', 'Committee Voting', 'Attorney Notifications', 'Financial Reporting'],
};

function calcModulePrice(key: ModuleKey, sizeId: OrgSizeId): number {
  const size = ORG_SIZE_OPTIONS.find((s) => s.id === sizeId)!;
  return Math.round((BASE_PRICES[key] * size.multiplier) / 500) * 500;
}

function calcTotal(modules: Set<ModuleKey>, sizeId: OrgSizeId): number {
  return Array.from(modules).reduce((sum, k) => sum + calcModulePrice(k, sizeId), 0);
}

function getTierLabel(modules: Set<ModuleKey>): string {
  if (modules.size <= 1) return 'Organizer';
  if (modules.size <= 3) return 'Political';
  return 'Full Platform';
}

function formatPrice(n: number): string {
  return '$' + n.toLocaleString();
}

function getSizeLabel(sizeId: OrgSizeId): string {
  return ORG_SIZE_OPTIONS.find((s) => s.id === sizeId)!.label;
}

function computeRecommended(
  pains: Set<PainId>,
  legAns: LegAnswer,
  pipeAns: PipeAnswer,
  pacAns: PacAnswer
): Set<ModuleKey> {
  const modules = new Set<ModuleKey>(['vol'] as ModuleKey[]);
  if (legAns === 'team' || legAns === 'shared' || pains.has('B') || pains.has('E')) {
    modules.add('leg');
  }
  if (pipeAns === 'active' || pipeAns === 'starting' || pains.has('C') || pains.has('E')) {
    modules.add('pipe');
  }
  if (pacAns === 'active' || pacAns === 'building' || pains.has('D') || pains.has('E')) {
    modules.add('pac');
  }
  return modules;
}

function getVolNarrative(pains: Set<PainId>): string {
  if (pains.has('A') || pains.has('E')) {
    return 'You flagged volunteer event logistics as a pain point. GroundGame replaces the signup spreadsheet, the paper check-in list, and the post-event attendance email with a single workflow - branded signup pages, offline check-in from a phone, and automatic attendance records.';
  }
  return 'Every plan includes the Volunteers module. Even if events are not your primary pain point today, branded signup pages and offline check-in are the foundation that every political operation builds on.';
}

function getLegNarrative(pains: Set<PainId>, legAns: LegAnswer): string {
  if (legAns === 'team') {
    return "Your legislative team needs a system that matches their sophistication. Visit logs tied to specific legislators and issues. Stance tracked over time. Lobby reports generated in minutes instead of hours. And when staff turns over, the institutional memory stays in the system, not in someone's inbox.";
  }
  if (pains.has('B') || pains.has('E')) {
    return "You told us legislator relationship tracking is a pain point. That's because it lives in someone's head or a personal spreadsheet right now. GroundGame makes every visit, every stance shift, and every issue engagement part of the permanent record, accessible to anyone on the team.";
  }
  if (legAns === 'shared') {
    return "Legislative work is part of someone's broader role, which means it is the first thing that loses structure when things get busy. A system that logs visits from a phone in the capitol hallway keeps the record alive without adding overhead.";
  }
  return 'Without dedicated legislative staff, the full engagement module would go unused. If your operation grows into legislative tracking, it is a straightforward add-on.';
}

function getPipeNarrative(pains: Set<PainId>, pipeAns: PipeAnswer): string {
  if (pipeAns === 'active') {
    return 'You are running candidate development - that work deserves a system that tracks the full journey. From first identification through cultivation, candidacy, and election. Cohort management for your leadership programs. And when they win, their record graduates to the legislative directory with the full history intact.';
  }
  if (pains.has('C') || pains.has('E')) {
    return "You flagged bench development as a challenge. Most organizations do this work informally or not at all because there is no tool for it. GroundGame's Pipeline module is the only purpose-built system for tracking prospect cultivation across election cycles.";
  }
  if (pipeAns === 'starting') {
    return 'You want to start cultivating candidates. Pipeline gives you the structure to do it systematically from day one, so you are building institutional knowledge instead of starting over with each staff transition.';
  }
  return 'Candidate development is not part of your current mission, so Pipeline would be unnecessary overhead. It is available if your political program expands in that direction.';
}

function getPacNarrative(pains: Set<PainId>, pacAns: PacAnswer): string {
  if (pacAns === 'active') {
    return 'This is where GroundGame is most differentiated. Your committee members vote by clicking a link - no accounts to manage. When they approve a contribution, the attorney notification generates automatically. Expenditure accounts track budget vs. actual in real time. Compliance documentation is one click.';
  }
  if (pains.has('D') || pains.has('E')) {
    return 'You flagged PAC administration as a pain point. It is one of the most manual, compliance-sensitive workflows in a political operation, and no existing tool handles it. GroundGame was built for exactly this.';
  }
  if (pacAns === 'building') {
    return 'Standing up a fund is the perfect time to build the governance process correctly. GroundGame gives you committee voting, attorney notifications, and expenditure tracking from day one, so you never retrofit a spreadsheet later.';
  }
  return "You don't administer a political fund right now. PAC is the most specialized part of GroundGame - valuable for orgs that need it, unnecessary for those that don't.";
}

function getNarrative(
  key: ModuleKey,
  pains: Set<PainId>,
  legAns: LegAnswer | null,
  pipeAns: PipeAnswer | null,
  pacAns: PacAnswer | null
): string {
  switch (key) {
    case 'vol': return getVolNarrative(pains);
    case 'leg': return getLegNarrative(pains, legAns ?? 'none');
    case 'pipe': return getPipeNarrative(pains, pipeAns ?? 'no');
    case 'pac': return getPacNarrative(pains, pacAns ?? 'no');
  }
}

function BackBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="text-[12px] text-text-3 hover:text-text-2 transition-colors duration-150 mb-6 inline-block"
    >
      Back
    </button>
  );
}

function StepHead({ heading, subtitle }: { heading: string; subtitle: string }) {
  return (
    <>
      <h2 className="font-display text-[24px] font-light text-text mb-2 leading-[1.2]">
        {heading}
      </h2>
      <p className="text-[13px] text-text-3 mb-6">{subtitle}</p>
    </>
  );
}

function optionClass(selected: boolean): string {
  return [
    'text-left p-4 rounded-xl border text-[14px] w-full transition-all duration-150',
    selected
      ? 'border-brand bg-paper-2 text-text font-medium'
      : 'border-rule-2 bg-white text-text-2 hover:border-rule hover:bg-paper',
  ].join(' ');
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path d="M2 4.5L6 7.5L10 4.5" />
    </svg>
  );
}

export default function PricingConfigurator() {
  const [step, setStep] = useState<Step>(1);
  const [selectedPains, setSelectedPains] = useState<Set<PainId>>(new Set());
  const [orgType, setOrgType] = useState<OrgTypeId | null>(null);
  const [orgSize, setOrgSize] = useState<OrgSizeId | null>(null);
  const [legAnswer, setLegAnswer] = useState<LegAnswer | null>(null);
  const [pipeAnswer, setPipeAnswer] = useState<PipeAnswer | null>(null);
  const [pacAnswer, setPacAnswer] = useState<PacAnswer | null>(null);
  const [activeModules, setActiveModules] = useState<Set<ModuleKey>>(new Set(['vol'] as ModuleKey[]));
  const [expandedModules, setExpandedModules] = useState<Set<ModuleKey>>(new Set());

  function togglePain(id: PainId) {
    setSelectedPains((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleModule(key: ModuleKey) {
    if (key === 'vol') return;
    setActiveModules((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function toggleExpanded(key: ModuleKey) {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function goToResults(pacAns: PacAnswer) {
    const recommended = computeRecommended(
      selectedPains,
      legAnswer!,
      pipeAnswer!,
      pacAns
    );
    setActiveModules(recommended);
    setExpandedModules(new Set());
    setStep('results');
  }

  function reset() {
    setSelectedPains(new Set());
    setOrgType(null);
    setOrgSize(null);
    setLegAnswer(null);
    setPipeAnswer(null);
    setPacAnswer(null);
    setActiveModules(new Set(['vol'] as ModuleKey[]));
    setExpandedModules(new Set());
    setStep(1);
  }

  const stepNum = step === 'results' ? 6 : (step as number);

  let content: React.ReactNode;

  if (step === 1) {
    content = (
      <div>
        <StepHead
          heading="What are the pain points in your political operation?"
          subtitle="Select all that apply - most organizations have more than one."
        />
        <div className="grid grid-cols-1 gap-2 mb-6">
          {PAIN_OPTIONS.map((opt) => {
            const sel = selectedPains.has(opt.id);
            return (
              <button
                key={opt.id}
                onClick={() => togglePain(opt.id)}
                className={[
                  'text-left p-4 rounded-xl border w-full transition-all duration-150',
                  sel ? 'border-brand bg-paper-2' : 'border-rule-2 bg-white hover:border-rule',
                ].join(' ')}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={[
                      'flex-shrink-0 w-[14px] h-[14px] rounded-[3px] border flex items-center justify-center mt-0.5 transition-all duration-150',
                      sel ? 'bg-brand border-brand' : 'border-rule bg-white',
                    ].join(' ')}
                  >
                    {sel && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none" aria-hidden="true">
                        <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <div className="text-[14px] font-medium text-text leading-snug">{opt.label}</div>
                    <div className="text-[12px] text-text-3 mt-0.5">{opt.desc}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <button
          disabled={selectedPains.size === 0}
          onClick={() => setStep(2)}
          className={[
            'h-10 px-6 rounded-lg text-[13px] font-medium transition-all duration-150',
            selectedPains.size > 0
              ? 'bg-brand text-white hover:opacity-90'
              : 'bg-rule-2 text-text-3 cursor-not-allowed',
          ].join(' ')}
        >
          Continue
        </button>
      </div>
    );
  } else if (step === 2) {
    content = (
      <div>
        <BackBtn onClick={() => setStep(1)} />
        <StepHead
          heading="What kind of organization are you?"
          subtitle="Helps us understand your operational context."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {ORG_TYPE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => { setOrgType(opt.id); setStep(3); }}
              className={optionClass(orgType === opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  } else if (step === 3) {
    content = (
      <div>
        <BackBtn onClick={() => setStep(2)} />
        <StepHead
          heading="How large is your organization?"
          subtitle="Member count helps us right-size your plan."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {ORG_SIZE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => { setOrgSize(opt.id); setStep(4); }}
              className={optionClass(orgSize === opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  } else if (step === 4) {
    content = (
      <div>
        <BackBtn onClick={() => setStep(3)} />
        <StepHead
          heading="Do you have staff dedicated to legislative work?"
          subtitle="A legislative director, lobbyist, or government affairs team."
        />
        <div className="grid grid-cols-1 gap-2">
          {LEG_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { setLegAnswer(opt.value); setStep(5); }}
              className={optionClass(legAnswer === opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  } else if (step === 5) {
    content = (
      <div>
        <BackBtn onClick={() => setStep(4)} />
        <StepHead
          heading="Do you cultivate future political candidates?"
          subtitle="Bench development, leadership programs, or candidate recruitment over election cycles."
        />
        <div className="grid grid-cols-1 gap-2">
          {PIPE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { setPipeAnswer(opt.value); setStep(6); }}
              className={optionClass(pipeAnswer === opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  } else if (step === 6) {
    content = (
      <div>
        <BackBtn onClick={() => setStep(5)} />
        <StepHead
          heading="Do you administer a PAC or political fund?"
          subtitle="Contribution requests, expenditure accounts, committee voting, attorney notifications."
        />
        <div className="grid grid-cols-1 gap-2">
          {PAC_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setPacAnswer(opt.value);
                goToResults(opt.value);
              }}
              className={optionClass(pacAnswer === opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  } else {
    const currentSize = orgSize ?? 'medium';
    const total = calcTotal(activeModules, currentSize);
    const tier = getTierLabel(activeModules);

    content = (
      <div>
        <BackBtn onClick={() => setStep(6)} />

        {/* Price card */}
        <div className="bg-[#1A2535] rounded-xl p-6 mb-4">
          <div className="text-[10px] font-semibold uppercase tracking-[0.8px] text-[#B0B8C4] mb-3">
            {tier}
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span
              className="font-display font-light text-white/95 leading-none"
              style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}
            >
              {formatPrice(total)}
            </span>
            <span className="text-[15px] text-[#8A95A5] pb-1">/year</span>
          </div>
          <div className="text-[13px] text-[#B0B8C4]">
            {activeModules.size} module{activeModules.size !== 1 ? 's' : ''} - {getSizeLabel(currentSize)} organization
          </div>
        </div>

        {/* Size selector */}
        <div className="bg-white border border-rule-2 rounded-xl p-4 mb-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.8px] text-text-3 mb-3">
            Pricing scales with organization size
          </p>
          <div className="flex flex-wrap gap-2">
            {ORG_SIZE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setOrgSize(opt.id)}
                className={[
                  'px-3 py-1.5 rounded-lg text-[12px] transition-all duration-150',
                  currentSize === opt.id
                    ? 'bg-brand text-white font-medium'
                    : 'bg-paper-2 text-text-2 hover:bg-paper-3',
                ].join(' ')}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Module cards */}
        <div className="space-y-3 mb-5">
          {MODULE_ORDER.map((key) => {
            const isVol = key === 'vol';
            const isActive = activeModules.has(key);
            const isExpanded = expandedModules.has(key);
            const color = MODULE_COLORS[key];
            const price = calcModulePrice(key, currentSize);
            const narrative = getNarrative(key, selectedPains, legAnswer, pipeAnswer, pacAnswer);

            return (
              <div
                key={key}
                className={[
                  'border border-rule-2 rounded-xl p-4 transition-opacity duration-200',
                  isActive ? 'opacity-100' : 'opacity-60',
                ].join(' ')}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 min-w-0 flex-wrap">
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: color }}
                    />
                    <span className="text-[14px] font-medium text-text leading-snug">
                      {MODULE_NAMES[key]}
                    </span>
                    {isVol && (
                      <span
                        className="text-[10px] font-semibold uppercase tracking-[0.5px] px-[6px] py-[2px] rounded border"
                        style={{ borderColor: color, color }}
                      >
                        Core
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0 mt-0.5">
                    <span className={`text-[13px] font-medium ${isActive ? 'text-text' : 'text-text-3'}`}>
                      {formatPrice(price)}/yr
                    </span>
                    <button
                      role="switch"
                      aria-checked={isActive}
                      disabled={isVol}
                      onClick={() => toggleModule(key)}
                      className={`relative w-9 h-5 rounded-full transition-colors duration-200 outline-none flex-shrink-0 ${
                        isVol ? 'cursor-not-allowed' : 'cursor-pointer'
                      }`}
                      style={{ background: isActive ? color : '#C8C3B8' }}
                    >
                      <span
                        className={`absolute top-[2px] w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${
                          isActive ? 'translate-x-[18px]' : 'translate-x-[2px]'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <p className="text-[13px] text-text-2 leading-[1.65] mb-3">{narrative}</p>

                <button
                  onClick={() => toggleExpanded(key)}
                  className="flex items-center gap-1.5 text-[12px] text-text-3 hover:text-text-2 transition-colors duration-150"
                >
                  <ChevronIcon open={isExpanded} />
                  {"What's included"}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'max-h-96 mt-3' : 'max-h-0'
                  }`}
                >
                  <ul className="space-y-1.5">
                    {MODULE_FEATURES[key].map((f) => (
                      <li key={f} className="flex items-baseline gap-1.5">
                        <span className="text-[10px] text-text-3 flex-shrink-0">-</span>
                        <span className="text-[13px] text-text-2">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA card */}
        <div className="border border-rule-2 rounded-xl p-6 mb-5">
          <h3 className="font-display text-[20px] font-light text-text mb-2 leading-[1.2]">
            Ready to see it in action?
          </h3>
          <p className="text-[14px] text-text-2 leading-[1.65] mb-4">
            {"We'll walk through the modules that match your operation - no deck, just the product."}
          </p>
          <Link
            href="/contact"
            className="flex items-center justify-center h-10 bg-brand text-white rounded-lg text-[13px] font-medium hover:opacity-90 transition-opacity duration-150 mb-3 no-underline"
          >
            Request a Demo
          </Link>
          <p className="text-[12px] text-text-3 text-center leading-[1.6]">
            Need something different? Multi-year, multi-org, or nonprofit pricing available.
          </p>
          <p className="text-[12px] text-center mt-1">
            <a
              href="mailto:hello@groundgameops.com"
              className="text-text-2 hover:text-text underline underline-offset-2 transition-colors duration-150"
            >
              hello@groundgameops.com
            </a>
          </p>
        </div>

        {/* Bottom nav */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setStep(6)}
            className="text-[12px] text-text-3 hover:text-text-2 transition-colors duration-150 underline underline-offset-2"
          >
            Change last answer
          </button>
          <button
            onClick={reset}
            className="text-[12px] text-text-3 hover:text-text-2 transition-colors duration-150 underline underline-offset-2"
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-rule-2 rounded-xl p-6 md:p-8">
      <div className="flex gap-1.5 mb-8">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${
              n <= stepNum ? 'bg-brand' : 'bg-rule-2'
            }`}
          />
        ))}
      </div>
      <div key={String(step)} className="step-enter">
        {content}
      </div>
    </div>
  );
}
