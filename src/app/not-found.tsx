import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-[140px] pb-32">
      <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-4">Page not found</div>
      <h1 className="font-display font-light leading-[1.06] tracking-[-0.02em] text-text mb-6" style={{ fontSize: 'clamp(36px, 4.8vw, 58px)' }}>
        That page isn&apos;t here.
      </h1>
      <p className="text-[17px] text-text-2 leading-[1.7] max-w-[520px] mb-8">It may have moved, or the link may have a typo. These are good places to start.</p>
      <div className="flex flex-wrap gap-4">
        <Link href="/" className="rounded-[6px] bg-[#545A8C] px-5 py-3 text-[14px] font-medium text-white no-underline hover:bg-[#474D7A]">Home</Link>
        <Link href="/support" className="rounded-[6px] border border-rule-2 px-5 py-3 text-[14px] font-medium text-text no-underline hover:bg-paper-2">Help center</Link>
        <Link href="/contact" className="rounded-[6px] border border-rule-2 px-5 py-3 text-[14px] font-medium text-text no-underline hover:bg-paper-2">Contact</Link>
      </div>
    </div>
  );
}
