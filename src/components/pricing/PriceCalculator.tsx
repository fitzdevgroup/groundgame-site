'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import book from '@/data/price-book.json';

type ModuleKey = keyof typeof book.modules;
type Tier = (typeof book.tiers)[number];

const MODULE_ORDER: ModuleKey[] = ['legislative', 'pipeline', 'volunteers', 'cope'];

const MODULE_BLURBS: Record<ModuleKey, string> = {
  legislative: 'Legislator profiles, visit notes, stances and issue tracking.',
  pipeline: 'Candidate prospects, stages and bench development over election cycles.',
  volunteers: 'Events, signups, check-in and attendance, with offline field tools.',
  cope: 'Political fund requests, committee votes and records.',
};

const SIZE_PRESETS = [
  { label: '1,500', value: 1500 },
  { label: '8,000', value: 8000 },
  { label: '30,000', value: 30000 },
  { label: '100,000', value: 100000 },
  { label: '230,000', value: 230000 },
];

const usd = (cents: number) =>
  '$' + (cents / 100).toLocaleString('en-US', { maximumFractionDigits: 0 });

function tierFor(employees: number): Tier | null {
  return book.tiers.find((t) => employees <= t.max_employees) ?? null;
}

function tierRange(index: number): string {
  const from = index === 0 ? 1 : book.tiers[index - 1].max_employees + 1;
  return `${from.toLocaleString('en-US')} to ${book.tiers[index].max_employees.toLocaleString('en-US')}`;
}

export default function PriceCalculator() {
  const [employeesText, setEmployeesText] = useState('8000');
  const [picked, setPicked] = useState<Record<ModuleKey, boolean>>({
    legislative: true,
    pipeline: false,
    volunteers: true,
    cope: false,
  });
  const [extraOrgs, setExtraOrgs] = useState(0);

  const employees = Math.max(0, parseInt(employeesText.replace(/[^0-9]/g, ''), 10) || 0);
  const tier = employees > 0 ? tierFor(employees) : null;
  const custom = employees > book.custom_above;
  const chosen = MODULE_ORDER.filter((m) => picked[m]);

  const quote = useMemo(() => {
    if (!tier) return null;
    const lines = chosen.map((m) => ({
      key: m,
      label: book.modules[m],
      cents: tier.prices[m],
    }));
    if (extraOrgs > 0) {
      lines.push({
        key: 'extra' as ModuleKey,
        label: `${extraOrgs} extra separate organization${extraOrgs > 1 ? 's' : ''}`,
        cents: book.extra_organization * extraOrgs,
      });
    }
    return { lines, total: lines.reduce((s, l) => s + l.cents, 0) };
  }, [tier, chosen, extraOrgs]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 items-start">
      <div>
        <label htmlFor="employees" className="block text-[13px] font-medium text-text mb-2">
          Represented employees
        </label>
        <p className="text-[13px] text-text-3 mb-3">
          Everyone your organization represents, members or not. This sets your size tier.
        </p>
        <input
          id="employees"
          inputMode="numeric"
          value={employeesText}
          onChange={(e) => setEmployeesText(e.target.value)}
          className="w-full max-w-[240px] rounded-md border border-rule bg-white px-3 py-2 text-[16px] text-text focus:outline-none focus:ring-2 focus:ring-brand/40"
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Example sizes">
          {SIZE_PRESETS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setEmployeesText(String(p.value))}
              className={`rounded-full border px-3 py-1 text-[13px] transition-colors ${
                employees === p.value
                  ? 'border-brand bg-brand text-white'
                  : 'border-rule text-text-2 hover:border-text-3'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <fieldset className="mt-10">
          <legend className="text-[13px] font-medium text-text mb-3">Modules</legend>
          <div className="space-y-3">
            {MODULE_ORDER.map((m) => (
              <label
                key={m}
                className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                  picked[m] ? 'border-brand bg-white' : 'border-rule-2 bg-paper-2/40 hover:border-rule'
                }`}
              >
                <input
                  type="checkbox"
                  checked={picked[m]}
                  onChange={(e) => setPicked({ ...picked, [m]: e.target.checked })}
                  className="mt-1 h-4 w-4 accent-[#1A2535]"
                />
                <span className="flex-1">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="text-[15px] font-medium text-text">{book.modules[m]}</span>
                    {tier && (
                      <span className="text-[14px] text-text-2 tabular-nums">
                        {usd(tier.prices[m])} / year
                      </span>
                    )}
                  </span>
                  <span className="block text-[13px] text-text-3 mt-0.5">{MODULE_BLURBS[m]}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-8">
          <label htmlFor="extra" className="block text-[13px] font-medium text-text mb-1">
            Separate organizations
          </label>
          <p className="text-[13px] text-text-3 mb-2">
            One organization is included. Add more only if you run separate organizations with
            their own data, such as a distinct PAC.
          </p>
          <select
            id="extra"
            value={extraOrgs}
            onChange={(e) => setExtraOrgs(Number(e.target.value))}
            className="rounded-md border border-rule bg-white px-3 py-2 text-[14px] text-text"
          >
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n === 0 ? 'None' : `${n} extra (${usd(book.extra_organization * n)} / year)`}
              </option>
            ))}
          </select>
        </div>
      </div>

      <aside
        className="rounded-xl bg-brand text-white p-6 lg:sticky lg:top-24"
        aria-live="polite"
      >
        <div className="text-[11px] font-medium tracking-[1px] uppercase text-white/60 mb-3">
          Your estimate
        </div>

        {employees === 0 && <p className="text-[14px] text-white/80">Enter your size to see prices.</p>}

        {custom && (
          <>
            <div className="font-display text-[30px] font-light leading-tight mb-2">Custom quote</div>
            <p className="text-[14px] text-white/80 leading-relaxed">
              Organizations over {book.custom_above.toLocaleString('en-US')} represented employees
              are priced individually. Tell us about your operation and we will put together a
              proposal.
            </p>
          </>
        )}

        {quote && !custom && (
          <>
            <div className="text-[13px] text-white/70 mb-1">
              {tier!.label} tier, {tierRange(book.tiers.indexOf(tier!))} represented employees
            </div>
            {quote.lines.length === 0 ? (
              <p className="text-[14px] text-white/80 mt-2">Pick at least one module.</p>
            ) : (
              <>
                <dl className="mt-3 space-y-2 border-t border-white/15 pt-3">
                  {quote.lines.map((l) => (
                    <div key={l.key} className="flex justify-between gap-4 text-[14px]">
                      <dt className="text-white/80">{l.label}</dt>
                      <dd className="tabular-nums">{usd(l.cents)}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 border-t border-white/15 pt-4 flex items-baseline justify-between">
                  <span className="text-[13px] text-white/70">List price per year</span>
                  <span className="font-display text-[34px] font-light tabular-nums">{usd(quote.total)}</span>
                </div>
                {employees > 0 && (
                  <p className="mt-1 text-[12px] text-white/60 text-right">
                    About ${(quote.total / 100 / employees).toFixed(2)} per represented employee
                  </p>
                )}
              </>
            )}
          </>
        )}

        <div className="mt-6 rounded-lg bg-white/10 p-4 text-[13px] leading-relaxed text-white/85">
          These are list prices, and they are the most you would pay. Founding member pricing is
          available to early organizations. Not sure about pricing or discounts? Reach out today
          and we will work it out together.
        </div>

        <Link
          href="/contact"
          className="mt-5 block rounded-md bg-white px-4 py-2.5 text-center text-[14px] font-medium text-brand hover:bg-paper transition-colors"
        >
          Talk to us about pricing
        </Link>
      </aside>
    </div>
  );
}
