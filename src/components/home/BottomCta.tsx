import EarlyAccessForm from '@/components/EarlyAccessForm';

export default function BottomCta() {
  return (
    <div className="bg-brand px-6 md:px-12 py-24">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_380px] gap-10 md:gap-[80px] items-center">
        {/* Left */}
        <div>
          <div className="text-[11px] font-medium tracking-[1px] uppercase text-[#B0B8C4] mb-[14px]">
            Early Access
          </div>
          <h2
            className="font-display font-light leading-[1.1] text-white/[0.92] mb-4"
            style={{ fontSize: 'clamp(32px, 3vw, 46px)' }}
          >
            We&apos;re working with a small group of labor political programs to
            get this right.
          </h2>
          <p className="text-[15px] text-[#B0B8C4] leading-[1.7] max-w-[420px]">
            GroundGame is in private beta. We&apos;re looking for political
            directors and political departments who want to help shape the tool
            and are willing to give honest feedback in exchange for early
            access.
            <br />
            <br />
            Questions? Email us directly at{' '}
            <a
              href="mailto:hello@groundgameops.com"
              className="text-[#C4CCD6] underline underline-offset-[3px] hover:text-white transition-colors"
            >
              hello@groundgameops.com
            </a>
          </p>
        </div>

        {/* Right: dark form card */}
        <div className="bg-white/[0.06] border border-white/10 rounded-[14px] p-7">
          <EarlyAccessForm variant="dark" />
        </div>
      </div>
    </div>
  );
}
