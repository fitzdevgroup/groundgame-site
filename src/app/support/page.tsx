import type { Metadata } from 'next';
import Link from 'next/link';
import SupportSearch from '@/components/support/SupportSearch';
import { categories } from '@/data/support';

export const metadata: Metadata = {
  title: 'Help center',
  description: 'Guides for getting started, each module, imports and administration.',
};

export default function SupportPage() {
  return (
    <>
      <div className="border-b border-rule-2">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-[100px] pb-12">
          <div className="text-[11px] font-medium tracking-[1px] uppercase text-text-3 mb-4">
            Support
          </div>
          <h1
            className="font-display font-light leading-[1.06] tracking-[-0.02em] text-text mb-4"
            style={{ fontSize: 'clamp(38px, 5vw, 62px)' }}
          >
            Support & Documentation
          </h1>
          <p className="text-[17px] text-text-2 leading-[1.7] max-w-[480px] mb-10">
            Step-by-step guides for every part of the platform.
          </p>
          <SupportSearch />
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category) => {
            const firstArticle = category.articles[0];
            const shown = category.articles.slice(0, 4);
            const extra = category.articles.length - 4;

            return (
              <Link
                key={category.slug}
                href={`/support/${category.slug}/${firstArticle.slug}`}
                className="group block bg-paper-2 border border-rule-2 rounded-xl p-5 no-underline hover:bg-paper-3 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: category.color }}
                  />
                  <p className="font-display text-[18px] font-semibold text-text leading-[1.2]">
                    {category.name}
                  </p>
                </div>
                <p className="text-[12px] text-text-3 mb-4">
                  {category.articles.length} article{category.articles.length !== 1 ? 's' : ''}
                </p>
                <ul className="space-y-1.5">
                  {shown.map((article) => (
                    <li key={article.slug} className="text-[13px] text-text-2 leading-[1.4] truncate">
                      {article.title}
                    </li>
                  ))}
                  {extra > 0 && (
                    <li className="text-[13px] text-text-3">
                      +{extra} more
                    </li>
                  )}
                </ul>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
