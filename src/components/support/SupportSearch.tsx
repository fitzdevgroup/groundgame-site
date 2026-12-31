'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { getAllArticles } from '@/data/support';

const ALL_ARTICLES = getAllArticles();

const SearchIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

export default function SupportSearch() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 150);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    setOpen(debouncedQuery.trim().length > 0);
  }, [debouncedQuery]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const results = debouncedQuery.trim()
    ? ALL_ARTICLES.filter(({ article }) => {
        const q = debouncedQuery.toLowerCase();
        return (
          article.title.toLowerCase().includes(q) ||
          article.summary.toLowerCase().includes(q)
        );
      }).slice(0, 8)
    : [];

  return (
    <div ref={containerRef} className="relative w-full max-w-[640px] mx-auto">
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-3 pointer-events-none">
          <SearchIcon />
        </span>
        <input
          type="text"
          aria-label="Search support articles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (debouncedQuery.trim().length > 0) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              setQuery('');
            }
          }}
          placeholder="Search articles..."
          className="w-full h-[52px] pl-11 pr-4 bg-white border border-rule rounded-xl text-[15px] text-text placeholder:text-text-3 outline-none focus:border-text-3 focus:ring-0 transition-colors"
        />
      </div>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-rule rounded-xl shadow-lg overflow-hidden z-50">
          {results.length === 0 ? (
            <div className="px-4 py-5 text-[14px] text-text-3">
              No results found.
            </div>
          ) : (
            <ul>
              {results.map(({ category, article }) => (
                <li key={`${category.slug}/${article.slug}`}>
                  <Link
                    href={`/support/${category.slug}/${article.slug}`}
                    onClick={() => {
                      setOpen(false);
                      setQuery('');
                    }}
                    className="flex flex-col px-4 py-3 hover:bg-paper transition-colors no-underline border-b border-rule-2 last:border-b-0"
                  >
                    <span className="text-[12px] text-text-3 mb-0.5">{category.name}</span>
                    <span className="text-[14px] font-medium text-text">{article.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
