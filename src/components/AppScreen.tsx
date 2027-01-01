import Image from 'next/image';

type Props = {
  name: string;
  theme?: 'light' | 'dark';
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/** A screenshot of the app in a quiet browser frame. Images live in public/app as {name}-desktop-{theme}.webp. */
export default function AppScreen({ name, theme = 'light', alt, priority, sizes = '(min-width: 1200px) 1100px, 100vw', className = '' }: Props) {
  const dark = theme === 'dark';
  return (
    <div
      className={`overflow-hidden rounded-[12px] border ${
        dark ? 'border-white/10 bg-[#111A26] shadow-[0_30px_90px_rgba(0,0,0,0.5)]' : 'border-rule-2 bg-white shadow-[0_24px_70px_rgba(26,37,53,0.14)]'
      } ${className}`}
    >
      <div className={`flex h-[30px] items-center gap-[6px] px-4 ${dark ? 'bg-white/[0.06]' : 'bg-[#ECE9E3]'}`} aria-hidden="true">
        <span className={`h-[9px] w-[9px] rounded-full ${dark ? 'bg-white/20' : 'bg-[#CFCAC0]'}`} />
        <span className={`h-[9px] w-[9px] rounded-full ${dark ? 'bg-white/20' : 'bg-[#CFCAC0]'}`} />
        <span className={`h-[9px] w-[9px] rounded-full ${dark ? 'bg-white/20' : 'bg-[#CFCAC0]'}`} />
      </div>
      <Image
        src={`/app/${name}-desktop-${theme}.webp`}
        alt={alt}
        width={2160}
        height={1350}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

/** A phone screenshot in a plain rounded frame. */
export function PhoneScreen({ name, theme = 'dark', alt }: { name: string; theme?: 'light' | 'dark'; alt: string }) {
  return (
    <div className="overflow-hidden rounded-[28px] border-[6px] border-[#0B121B] bg-[#0B121B] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      <Image src={`/app/${name}-phone-${theme}.webp`} alt={alt} width={780} height={1688} sizes="260px" className="block h-auto w-full" />
    </div>
  );
}
