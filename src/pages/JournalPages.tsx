import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/salonData';
import { EditorialImage } from '../components/EditorialMedia';
import { useRouter } from '../components/RouterContext';

const JOURNAL_CATEGORIES: Array<'All' | JournalArticle['category']> = [
  'All',
  'Hair Care & Styling',
  'Nail Trends',
  'Skincare Tips',
  'Spa & Wellness',
  'Bridal Beauty Inspiration',
];

export function JournalListPage() {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<'All' | JournalArticle['category']>(
    'All'
  );

  const visibleArticles =
    selectedCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <main>
      <section className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-24 border-b border-[#BCB166]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-3">
            Editorial Publication
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
            The Beauty <span className="italic font-normal">Journal.</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#FFEEC6]/80 max-w-2xl leading-relaxed">
            Seasonal Indian hair and skincare notes, bridal preparation guides, nail colour edits,
            and spa stillness essays written by our studio specialists.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {JOURNAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#BCB166] text-[#120B12]'
                    : 'bg-[#1E1521] border border-[#BCB166]/25 text-[#FFEEC6]/85 hover:border-[#BCB166]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFEEC6] text-[#120B12] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-14">
          {visibleArticles.map((article, idx) => (
            <article
              key={article.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-[#341F34]/15 last:border-b-0 last:pb-0"
            >
              <a
                href={`/journal/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/journal/${article.slug}`);
                }}
                className={`lg:col-span-6 overflow-hidden border border-[#341F34]/15 block group ${
                  idx % 2 === 1 ? 'lg:order-2 aspect-[4/3]' : 'aspect-[16/10]'
                }`}
              >
                <EditorialImage
                  src={article.image}
                  alt={article.title}
                  objectPosition={article.imagePosition}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </a>

              <div
                className={`lg:col-span-6 space-y-4 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="flex items-center gap-2 text-xs text-[#341F34]/75">
                  <span className="font-semibold text-[#341F34]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedLabel}</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#120B12]">
                  <a
                    href={`/journal/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/journal/${article.slug}`);
                    }}
                    className="hover:text-[#341F34] transition-colors"
                  >
                    {article.title}
                  </a>
                </h2>
                <p className="text-sm sm:text-base text-[#341F34]/85 leading-relaxed">
                  {article.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(`/journal/${article.slug}`)}
                  className="inline-flex items-center gap-2 pt-2 text-xs font-semibold tracking-[0.15em] uppercase text-[#120B12] border-b border-[#120B12] pb-1 hover:border-[#BCB166] cursor-pointer"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function JournalArticlePage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug) || JOURNAL_ARTICLES[0];
  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <main>
      <article>
        <header className="bg-[#120B12] text-[#FFEEC6] py-16 md:py-24 border-b border-[#BCB166]/20">
          <div className="max-w-[960px] mx-auto px-5 sm:px-8">
            <button
              type="button"
              onClick={() => navigate('/journal')}
              className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#BCB166] hover:text-[#FFEEC6] mb-8 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to The Beauty Journal</span>
            </button>

            <div className="flex items-center gap-2.5 text-xs text-[#BCB166] mb-4">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedLabel}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl leading-[1.1] text-[#FFEEC6]">
              {article.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#FFEEC6]/80 leading-relaxed">
              {article.excerpt}
            </p>
          </div>
        </header>

        <section className="bg-[#FFEEC6] text-[#120B12] py-14 md:py-20">
          <div className="max-w-[960px] mx-auto px-5 sm:px-8">
            <div className="aspect-[16/9] overflow-hidden border border-[#341F34]/15 mb-12">
              <EditorialImage
                src={article.image}
                alt={article.title}
                objectPosition={article.imagePosition}
              />
            </div>

            <div className="max-w-[70ch] mx-auto space-y-8">
              <p className="font-editorial text-xl sm:text-2xl leading-relaxed text-[#120B12]">
                {article.body.intro}
              </p>

              {article.body.sections.map((sec) => (
                <div key={sec.heading} className="space-y-4 pt-2">
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#120B12]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-base leading-[1.75] text-[#341F34]/95">
                      {p}
                    </p>
                  ))}
                </div>
              ))}

              <div className="mt-10 pt-8 border-t border-[#341F34]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <p className="font-editorial italic text-base text-[#341F34] max-w-md">
                  {article.body.closingNote}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/contact#book')}
                  className="px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#120B12] text-[#FFEEC6] hover:bg-[#341F34] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Book a Consultation
                </button>
              </div>
            </div>
          </div>
        </section>
      </article>

      {/* Related Stories */}
      <section className="bg-[#1E1521] text-[#FFEEC6] py-16 border-t border-[#BCB166]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="text-xs tracking-[0.2em] uppercase text-[#BCB166] mb-6">
            Continue Reading
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {related.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => navigate(`/journal/${rel.slug}`)}
                className="text-left bg-[#120B12] border border-[#BCB166]/20 p-6 hover:border-[#BCB166] transition-colors cursor-pointer"
              >
                <p className="text-xs text-[#BCB166]">
                  {rel.category} · {rel.readTime}
                </p>
                <h3 className="font-editorial text-xl sm:text-2xl text-[#FFEEC6] mt-2">
                  {rel.title}
                </h3>
                <p className="text-sm text-[#FFEEC6]/75 mt-2 leading-relaxed">{rel.excerpt}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
