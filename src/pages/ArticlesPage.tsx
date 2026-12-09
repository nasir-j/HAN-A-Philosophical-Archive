import { ExternalLink, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkButton,
  PageTransition,
  SectionHeading,
} from '../components/EditorialPrimitives';
import { articles, getBooksByIds, getConceptsByIds } from '../utils/archive';

const CATEGORIES = [
  'All',
  'Academic Article',
  'Essay',
  'Interview',
  'Book Review',
  'Critical Discussion',
] as const;

export function ArticlesPage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesCat = selectedCategory === 'All' || a.category === selectedCategory;
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.publicationVenue.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionHeading
          eyebrow="Secondary Literature"
          title="Articles, Essays & Interviews"
          description="An organized collection of academic articles, essays, interviews, book reviews, and critical discussions engaging with Byung-Chul Han's work."
        />

        {/* Search & Category Pills */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-subtle)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, authors, or venues..."
              aria-label="Search articles"
              className="w-full rounded-lg border border-[var(--color-rule)] bg-transparent py-2.5 pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-accent)] focus:outline-none dark:border-[var(--color-rule-dark)] dark:text-[#EAE7E1]"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by article category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[var(--color-ink)] text-[var(--color-ivory)] dark:bg-[#EAE7E1] dark:text-[#121211]'
                    : 'border border-[var(--color-rule)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink-muted)] dark:border-[var(--color-rule-dark)] dark:text-[#A5A199]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] dark:divide-[var(--color-rule-dark)] dark:border-[var(--color-rule-dark)]">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-sm text-[var(--color-ink-muted)]">
              No articles match your current filter.
            </p>
          ) : (
            filtered.map((art) => {
              const relatedBooks = getBooksByIds(art.bookIds);
              const relatedConcepts = getConceptsByIds(art.conceptIds);
              return (
                <article key={art.id} className="py-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
                      {art.category}
                    </span>
                    <span className="text-xs text-[var(--color-ink-subtle)]">
                      {art.publicationVenue} · {art.publicationDate}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl dark:text-[#F2EFE9]">
                    {art.title}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)]">By {art.author}</p>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
                    {art.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {relatedBooks.map((b) => (
                        <Link
                          key={b.id}
                          to={`/books/${b.id}`}
                          className="rounded-full bg-[var(--color-ivory-muted)] px-3 py-1 text-[11px] font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] dark:bg-[#23221F] dark:text-[#A5A199]"
                        >
                          Book: {b.title}
                        </Link>
                      ))}
                      {relatedConcepts.map((c) => (
                        <Link
                          key={c.id}
                          to={`/concepts/${c.id}`}
                          className="rounded-full border border-[var(--color-rule)] px-3 py-1 text-[11px] text-[var(--color-ink-muted)] hover:border-[var(--color-accent)] dark:border-[var(--color-rule-dark)] dark:text-[#A5A199]"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <BookmarkButton
                        item={{
                          id: art.id,
                          type: 'article',
                          title: art.title,
                          subtitle: `${art.category} · ${art.publicationVenue}`,
                          path: '/articles',
                        }}
                      />
                      <a
                        href={art.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-rule)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink-muted)] dark:border-[var(--color-rule-dark)] dark:text-[#EAE7E1]"
                      >
                        Source <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </PageTransition>
  );
}
