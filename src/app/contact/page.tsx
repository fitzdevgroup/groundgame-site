import type { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import ContactFaq from '@/components/contact/ContactFaq';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Request access or ask a question about GroundGame.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <div className="border-b border-rule-2">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-[100px] pb-12">
          <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-4">
            Get In Touch
          </div>
          <h1
            className="font-display font-light leading-[1.06] tracking-[-0.02em] text-text"
            style={{ fontSize: 'clamp(38px, 5vw, 62px)' }}
          >
            {'Let\'s talk about your political program.'}
          </h1>
        </div>
      </div>

      {/* Two-column section */}
      <div id="contact-form" className="max-w-[1200px] mx-auto px-6 md:px-12 py-14">
        <div className="md:grid md:grid-cols-[5fr_7fr] md:gap-16 md:items-start">

          {/* Left: copy */}
          <div className="mb-10 md:mb-0">
            <p className="text-[16px] text-text-2 leading-[1.65] mb-5">
              GroundGame is built for political departments at labor unions and advocacy
              organizations. If your legislative program, PAC, candidate pipeline, or volunteer
              operation is running on spreadsheets and email threads, we should talk.
            </p>
            <p className="text-[16px] text-text-2 leading-[1.65] mb-10">
              A demo is a walkthrough of the actual product with your use cases, not a slide deck.
              We will ask about your operation, show you the modules that fit, and answer
              questions. Most calls run about 30 minutes.
            </p>

            <div className="space-y-1.5">
              <a
                href="mailto:hello@groundgameops.com"
                className="block text-[15px] font-semibold text-text no-underline hover:underline hover:underline-offset-2 transition-colors"
              >
                hello@groundgameops.com
              </a>
              <p className="text-[14px] text-text-3">
                We typically respond within one business day.
              </p>
            </div>
          </div>

          {/* Right: form card */}
          <div className="bg-paper-2 border border-rule-2 rounded-xl p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </div>

      {/* FAQ section */}
      <div className="border-t border-rule-2">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-14">
          <div className="max-w-[640px]">
            <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-6">
              Common questions
            </div>
            <ContactFaq />
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="border-t border-rule-2">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-20 flex flex-col items-center text-center">
          <h2
            className="font-display font-light text-text mb-7"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
          >
            Ready to see it?
          </h2>
          <a
            href="#contact-form"
            className="inline-flex items-center justify-center h-11 px-6 bg-brand text-white text-[14px] font-medium font-sans rounded-lg no-underline transition-opacity hover:opacity-[0.88] mb-5"
          >
            Request a Demo
          </a>
          <a
            href="mailto:hello@groundgameops.com"
            className="text-[14px] text-text-3 no-underline hover:text-text-2 transition-colors"
          >
            hello@groundgameops.com
          </a>
        </div>
      </div>
    </>
  );
}
