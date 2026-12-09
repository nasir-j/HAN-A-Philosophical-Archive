import { ArrowRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkButton,
  PageTransition,
  SectionHeading,
} from '../components/EditorialPrimitives';
import { concepts } from '../utils/archive';

export function ConceptsPage() {
  const [query, setQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('All');

  const themes = useMemo(
    () => ['All', ...Array.from(new Set(concepts.map((c) => c.theme)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return concepts.filter((c) => {
      const matchesTheme = selectedTheme === 'All' || c.theme === selectedTheme;
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        (c.germanTerm && c.germanTerm.toLowerCase().includes(q)) ||
        c.definition.toLowerCase().includes(q);
      return matchesTheme && matchesQuery;
    });
  }, [query, selectedTheme]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionHeading
          eyebrow="Conceptual Lexicon"
          title="Philosophical Concepts"
          description="Dedicated analyses of Byung-Chul Han's core concepts, interconnected with his books, quotations, and philosophical interlocutors."
        />

        <div className="mt-8 grid gap-4 md:grid-cols-12">
          <div className="relative md:col-span-7">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-subtle)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search concepts or German terms..."
              aria-label="Search concepts"
              className="w-full rounded-lg border border-[var(--color-rule)] bg-transparent py-2.5 pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-accent)] focus:outline-none dark:border-[var(--color-rule-dark)] dark:text-[#EAE7E1]"
            />
          </div>

          <div className="md:col-span-5">
            <select
              value={selectedTheme}
              onChange={(e) => setSelectedTheme(e.target.value)}
              aria-label="Filter by philosophical theme"
              className="w-full rounded-lg border border-[var(--color-rule)] bg-[var(--color-ivory)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)] dark:text-[#EAE7E1]"
            >
              {themes.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Philosophical Themes' : t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((concept) => (
            <article
              key={concept.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-rule)] p-6 transition-colors hover:border-[var(--color-ink-muted)] dark:border-[var(--color-rule-dark)] dark:hover:border-[#5C5954]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
                    {concept.theme}
                  </span>
                  {concept.germanTerm && (
                    <span className="text-xs italic text-[var(--color-ink-subtle)]">
                      {concept.germanTerm}
                    </span>
                  )}
                </div>

                <Link to={`/concepts/${concept.id}`} className="group block mt-2">
                  <h2 className="font-serif-display text-3xl font-semibold text-[var(--color-ink)] group-hover:underline dark:text-[#F2EFE9]">
                    {concept.name}
                  </h2>
                </Link>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
                  {concept.definition}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--color-rule)] pt-4 dark:border-[var(--color-rule-dark)]">
                <Link
                  to={`/concepts/${concept.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] hover:underline dark:text-[#EAE7E1]"
                >
                  Read Analysis <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <BookmarkButton
                  item={{
                    id: concept.id,
                    type: 'concept',
                    title: concept.name,
                    subtitle: concept.theme,
                    path: `/concepts/${concept.id}`,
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
