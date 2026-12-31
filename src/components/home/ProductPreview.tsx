import Image from 'next/image';

export default function ProductPreview() {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="rounded-[12px] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.15)] border border-rule-2">
          <div className="h-[38px] bg-[#E4E2DE] flex items-center px-4 gap-[7px] flex-shrink-0">
            <div className="w-[11px] h-[11px] rounded-full bg-[#FF5F57]" />
            <div className="w-[11px] h-[11px] rounded-full bg-[#FEBC2E]" />
            <div className="w-[11px] h-[11px] rounded-full bg-[#28C840]" />
          </div>
          <Image
            src="/screenshots/dashboard.png"
            alt="GroundGame legislative dashboard showing stance metrics, recent visits, and quick actions"
            width={1440}
            height={900}
            priority={true}
            className="w-full h-auto block"
          />
        </div>
      </div>
    </section>
  );
}
