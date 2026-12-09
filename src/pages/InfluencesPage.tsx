import { ArrowRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkButton,
  PageTransition,
  SectionHeading,
  VerificationBadge,
} from '../components/EditorialPrimitives';
import { scholars } from '../utils/archive';

export function InfluencesPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return scholars;
    return scholars.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.tradition.toLowerCase().includes(q) ||
        s.relationshipToHan.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionHeading
          eyebrow="Genealogy of Thought"
          title="Intellectual Influences"
          description="Philosophers and critical theorists referenced by Byung-Chul Han, with explicit distinction between established philosophical context and edition-level citations."
        />

        <div className="mt-8 relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-subtle)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search philosophers or traditions..."
            aria-label="Search philosophers"
            className="w-full rounded-lg border border-[var(--color-rule)] bg-transparent py-2.5 pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-accent)] focus:outline-none dark:border-[var(--color-rule-dark)] dark:text-[#EAE7E1]"
          />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((scholar) => (
            <article
              key={scholar.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-rule)] p-6 transition-colors hover:border-[var(--color-ink-muted)] dark:border-[var(--color-rule-dark)] dark:hover:border-[#5C5954]"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-[var(--color-ink-muted)]">
                  <span>{scholar.lifespan}</span>
                  <VerificationBadge status={scholar.relationshipStatus} />
                </div>

                <Link to={`/influences/${scholar.id}`} className="group block mt-3">
                  <h2 className="font-serif-display text-3xl font-semibold text-[var(--color-ink)] group-hover:underline dark:text-[#F2EFE9]">
                    {scholar.name}
                  </h2>
                </Link>
                <p className="mt-1 text-xs font-medium text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
                  {scholar.tradition}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                  {scholar.relationshipToHan}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--color-rule)] pt-4 dark:border-[var(--color-rule-dark)]">
                <Link
                  to={`/influences/${scholar.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] hover:underline dark:text-[#EAE7E1]"
                >
                  View Profile <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <BookmarkButton
                  item={{
                    id: scholar.id,
                    type: 'scholar',
                    title: scholar.name,
                    subtitle: scholar.tradition,
                    path: `/influences/${scholar.id}`,
                  }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
