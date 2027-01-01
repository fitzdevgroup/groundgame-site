import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-ink py-7 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <Link href="/" className="flex items-center no-underline">
          <Image
            src="/logos/groundgame-logo-dark.png"
            alt="GroundGame"
            width={130}
            height={40}
            className="h-[28px] w-auto"
          />
        </Link>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="mailto:hello@groundgameops.com"
            className="text-[12px] text-[#8A95A5] no-underline transition-colors duration-150 hover:text-[#C4CCD6]"
          >
            hello@groundgameops.com
          </a>
          <Link
            href="/features"
            className="text-[12px] text-[#8A95A5] no-underline transition-colors duration-150 hover:text-[#C4CCD6]"
          >
            Features
          </Link>
          <Link
            href="/security"
            className="text-[12px] text-[#8A95A5] no-underline transition-colors duration-150 hover:text-[#C4CCD6]"
          >
            Security
          </Link>
          <Link
            href="/pricing"
            className="text-[12px] text-[#8A95A5] no-underline transition-colors duration-150 hover:text-[#C4CCD6]"
          >
            Pricing
          </Link>
          <Link
            href="/support"
            className="text-[12px] text-[#8A95A5] no-underline transition-colors duration-150 hover:text-[#C4CCD6]"
          >
            Support
          </Link>
          <Link
            href="/contact"
            className="text-[12px] text-[#8A95A5] no-underline transition-colors duration-150 hover:text-[#C4CCD6]"
          >
            Contact
          </Link>
          <a
            href="#"
            className="text-[12px] text-[#8A95A5] no-underline transition-colors duration-150 hover:text-[#C4CCD6]"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-[12px] text-[#8A95A5] no-underline transition-colors duration-150 hover:text-[#C4CCD6]"
          >
            Terms
          </a>
        </div>

        <div className="text-[11px] text-[#8A95A5]">© 2026 FitzDevGroup</div>
      </div>
    </footer>
  );
}
