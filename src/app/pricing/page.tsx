import type { Metadata } from 'next';
import PriceCalculator from '@/components/pricing/PriceCalculator';
import PricingFaq from '@/components/pricing/PricingFaq';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Annual pricing by module and number of represented employees, with a calculator. Founding member pricing available.',
};

const PLATFORM_INCLUDES = [
  'Unified people CRM',
  'Global search (Cmd+K)',
  'CSV import and export',
  'Role-based permissions (50+ keys)',
  'PDF report export',
  'Offline-first field tools (PWA)',
  'Full audit trail',
  'Multi-tenant data isolation',
];

export default function PricingPage() {
  return (
    <>
      <div className="border-b border-rule-2">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-[100px] pb-16">
          <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-4">
            Pricing
          </div>
          <h1
            className="font-display font-light leading-[1.06] tracking-[-0.02em] text-text mb-6"
            style={{ fontSize: 'clamp(38px, 5vw, 62px)' }}
          >
            Plans that fit how you actually work.
          </h1>
          <p className="text-[17px] text-text-2 leading-[1.7] max-w-[560px]">
            Tell us how many people you represent and which modules you need. The price
            updates as you choose.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Orienting content */}
        <div className="pt-10 pb-8 border-b border-rule-2">
          <p className="text-[15px] text-text-2 leading-[1.75] max-w-[620px]">
            GroundGame is priced by module and by the number of employees your organization
            represents. Pick only the modules your operation uses. The platform itself, with the
            people directory, search, permissions and audit trail, comes with whichever you pick.
          </p>
        </div>

        {/* Configurator */}
        <div className="py-12">
          <PriceCalculator />
        </div>

        {/* What every plan includes */}
        <div className="border-t border-rule-2 pt-14 pb-14">
          <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-5">
            What every plan includes
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-3">
            {PLATFORM_INCLUDES.map((item) => (
              <div key={item} className="flex items-baseline gap-2">
                <div className="w-1 h-1 rounded-full bg-text-3 flex-shrink-0 mt-[7px]" />
                <span className="text-[14px] text-text-2">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="border-t border-rule-2 pt-14 pb-16">
          <div className="max-w-[640px]">
            <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-6">
              Frequently asked
            </div>
            <PricingFaq />
            <p className="mt-8 text-[14px] text-text-2">
              More questions?{' '}
              <a
                href="mailto:hello@groundgameops.com"
                className="text-text underline underline-offset-2 hover:opacity-70 transition-opacity duration-150"
              >
                hello@groundgameops.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
