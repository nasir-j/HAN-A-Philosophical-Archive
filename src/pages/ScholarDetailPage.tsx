import { ArrowLeft, BookOpen } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  BookmarkButton,
  PageTransition,
  VerificationBadge,
} from '../components/EditorialPrimitives';
import {
  getBookById,
  getBooksByIds,
  getConceptsByIds,
  getScholarById,
} from '../utils/archive';

export function ScholarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const scholar = id ? getScholarById(id) : undefined;

  if (!scholar) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="font-serif-display text-3xl font-semibold">Scholar Not Found</h1>
        <Link
          to="/influences"
          className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--color-accent)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Return to Influences
        </Link>
      </div>
    );
  }

  const relatedBooks = getBooksByIds(scholar.bookIds);
  const relatedConcepts = getConceptsByIds(scholar.conceptIds);

  return (
    <PageTransition>
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <Link
          to="/influences"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] dark:hover:text-[#F2EFE9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Intellectual Influences
        </Link>

        <header className="mt-8 border-b border-[var(--color-rule)] pb-8 dark:border-[var(--color-rule-dark)]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
              {scholar.tradition} · {scholar.lifespan}
            </span>
            <VerificationBadge status={scholar.relationshipStatus} />
          </div>

          <h1 className="mt-3 font-serif-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl dark:text-[#F2EFE9]">
            {scholar.name}
          </h1>

          <p className="mt-5 font-editorial-body text-lg leading-relaxed text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
            {scholar.biography}
          </p>

          <div className="mt-6">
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
        </header>

        <section className="mt-10 space-y-8">
          <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-ivory-muted)]/50 p-6 sm:p-8 dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)]">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
              Relationship to Byung-Chul Han&apos;s Arguments
            </h2>
            <p className="mt-3 font-editorial-body text-lg leading-relaxed text-[var(--color-ink)] dark:text-[#F2EFE9]">
              {scholar.relationshipToHan}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
                Major Philosophical Contributions
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
                {scholar.majorContributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
                Relevant Works
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
                {scholar.relevantWorks.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Verified References in Han's Books */}
        <section className="mt-12">
          <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
            References in Han&apos;s Books
          </h2>
          <div className="mt-4 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] dark:divide-[var(--color-rule-dark)] dark:border-[var(--color-rule-dark)]">
            {scholar.verifiedReferences.map((ref) => {
              const book = getBookById(ref.bookId);
              return (
                <div key={ref.bookId} className="py-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {book ? (
                      <Link
                        to={`/books/${book.id}`}
                        className="font-serif-display text-xl font-medium hover:underline"
                      >
                        {book.title} ({book.publicationYear})
                      </Link>
                    ) : (
                      <span className="font-medium">{ref.bookId}</span>
                    )}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[var(--color-ink-subtle)]">
                        {ref.pageReference}
                      </span>
                      <VerificationBadge status={ref.status} />
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                    {ref.note}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Connected Books & Concepts */}
        <section className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              Connected Books
            </h2>
            <ul className="mt-4 space-y-2.5">
              {relatedBooks.map((b) => (
                <li key={b.id}>
                  <Link
                    to={`/books/${b.id}`}
                    className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                    {b.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              Connected Concepts
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {relatedConcepts.map((c) => (
                <Link
                  key={c.id}
                  to={`/concepts/${c.id}`}
                  className="rounded-full border border-[var(--color-rule)] px-3.5 py-1.5 text-xs font-medium hover:border-[var(--color-accent)] dark:border-[var(--color-rule-dark)]"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
