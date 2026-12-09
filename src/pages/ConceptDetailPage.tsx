import { ArrowLeft, BookOpen } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  BookmarkButton,
  PageTransition,
  QuoteCard,
  VerificationBadge,
} from '../components/EditorialPrimitives';
import {
  getBooksByIds,
  getConceptById,
  getConceptsByIds,
  getQuotesByIds,
  getScholarsByIds,
} from '../utils/archive';

export function ConceptDetailPage() {
  const { id } = useParams<{ id: string }>();
  const concept = id ? getConceptById(id) : undefined;

  if (!concept) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="font-serif-display text-3xl font-semibold">Concept Not Found</h1>
        <Link
          to="/concepts"
          className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--color-accent)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Return to Concepts
        </Link>
      </div>
    );
  }

  const relatedBooks = getBooksByIds(concept.bookIds);
  const relatedQuotes = getQuotesByIds(concept.quoteIds);
  const relatedConcepts = getConceptsByIds(concept.relatedConceptIds);
  const relatedScholars = getScholarsByIds(concept.scholarIds);

  return (
    <PageTransition>
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <Link
          to="/concepts"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] dark:hover:text-[#F2EFE9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Philosophical Concepts
        </Link>

        <header className="mt-8 border-b border-[var(--color-rule)] pb-8 dark:border-[var(--color-rule-dark)]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
              {concept.theme}
            </span>
            <VerificationBadge status={concept.verificationStatus} />
          </div>

          <h1 className="mt-3 font-serif-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl dark:text-[#F2EFE9]">
            {concept.name}
          </h1>
          {concept.germanTerm && (
            <p className="mt-1 font-serif-display text-xl italic text-[var(--color-ink-muted)]">
              {concept.germanTerm}
            </p>
          )}

          <p className="mt-5 font-editorial-body text-xl leading-relaxed text-[var(--color-ink)] dark:text-[#EAE7E1]">
            {concept.definition}
          </p>

          <div className="mt-6">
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
        </header>

        <section className="mt-10 space-y-8">
          <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-ivory-muted)]/50 p-6 sm:p-8 dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)]">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
              Central Argument
            </h2>
            <p className="mt-3 font-editorial-body text-lg leading-relaxed text-[var(--color-ink)] dark:text-[#F2EFE9]">
              {concept.centralArgument}
            </p>
          </div>

          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Detailed Explanation
            </h2>
            <p className="mt-3 font-editorial-body text-lg leading-relaxed text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
              {concept.detailedExplanation}
            </p>
          </div>
        </section>

        {relatedQuotes.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Relevant Formulations & Quotations
            </h2>
            <div className="mt-6 space-y-6">
              {relatedQuotes.map((q) => (
                <QuoteCard key={q.id} quote={q} />
              ))}
            </div>
          </section>
        )}

        {/* Connections */}
        <section className="mt-12 grid gap-8 border-t border-[var(--color-rule)] pt-10 md:grid-cols-3 dark:border-[var(--color-rule-dark)]">
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              Related Books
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
              Intellectual Connections
            </h2>
            <ul className="mt-4 space-y-2.5">
              {relatedScholars.map((s) => (
                <li key={s.id}>
                  <Link to={`/influences/${s.id}`} className="text-sm font-medium hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              Related Concepts
            </h2>
            <ul className="mt-4 space-y-2.5">
              {relatedConcepts.map((rc) => (
                <li key={rc.id}>
                  <Link to={`/concepts/${rc.id}`} className="text-sm font-medium hover:underline">
                    {rc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
