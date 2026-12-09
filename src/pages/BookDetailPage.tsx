import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  BookmarkButton,
  PageTransition,
  QuoteCard,
  VerificationBadge,
} from '../components/EditorialPrimitives';
import {
  getArticlesByIds,
  getBookById,
  getBooksByIds,
  getConceptsByIds,
  getQuotesByIds,
  getScholarsByIds,
} from '../utils/archive';

export function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const book = id ? getBookById(id) : undefined;

  if (!book) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="font-serif-display text-3xl font-semibold">Volume Not Found</h1>
        <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
          The requested book entry could not be located in the archive.
        </p>
        <Link
          to="/books"
          className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--color-accent)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Return to Books Library
        </Link>
      </div>
    );
  }

  const concepts = getConceptsByIds(book.conceptIds);
  const scholars = getScholarsByIds(book.scholarIds);
  const quotes = getQuotesByIds(book.quoteIds);
  const relatedBooks = getBooksByIds(book.relatedBookIds);
  const relatedArticles = getArticlesByIds(book.relatedArticleIds);

  return (
    <PageTransition>
      <article className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <Link
          to="/books"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] dark:hover:text-[#F2EFE9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Books Library
        </Link>

        {/* Top Metadata & Cover */}
        <header className="mt-8 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="aspect-[3/4] overflow-hidden rounded-xl border border-[var(--color-rule)] bg-[var(--color-ivory-muted)] dark:border-[var(--color-rule-dark)] dark:bg-[#23221F]">
              <img
                src={book.coverImage}
                alt={`Cover of ${book.title}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
                  {book.category}
                </span>
                <VerificationBadge status={book.verificationStatus} />
              </div>

              <h1 className="mt-3 font-serif-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl dark:text-[#F2EFE9]">
                {book.title}
              </h1>
              {book.subtitle && (
                <p className="mt-1 font-serif-display text-xl text-[var(--color-ink-muted)]">
                  {book.subtitle}
                </p>
              )}

              <p className="mt-4 font-editorial-body text-lg leading-relaxed text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
                {book.shortDescription}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[var(--color-rule)] py-4 text-xs sm:grid-cols-4 dark:border-[var(--color-rule-dark)]">
                <div>
                  <dt className="text-[var(--color-ink-subtle)]">Original Title</dt>
                  <dd className="mt-0.5 font-medium italic">{book.originalTitle}</dd>
                </div>
                <div>
                  <dt className="text-[var(--color-ink-subtle)]">Language & Year</dt>
                  <dd className="mt-0.5 font-medium">
                    {book.originalLanguage} ({book.publicationYear})
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-ink-subtle)]">Translator</dt>
                  <dd className="mt-0.5 font-medium">{book.translator}</dd>
                </div>
                <div>
                  <dt className="text-[var(--color-ink-subtle)]">Publisher</dt>
                  <dd className="mt-0.5 font-medium">{book.publisher}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <BookmarkButton
                item={{
                  id: book.id,
                  type: 'book',
                  title: book.title,
                  subtitle: `${book.originalTitle} (${book.publicationYear})`,
                  path: `/books/${book.id}`,
                }}
              />
            </div>
          </div>
        </header>

        {/* Central Argument & Detailed Summary */}
        <section className="mt-14 space-y-8">
          <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-ivory-muted)]/50 p-6 sm:p-8 dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)]">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
              Central Argument
            </h2>
            <p className="mt-3 font-editorial-body text-xl leading-relaxed text-[var(--color-ink)] dark:text-[#F2EFE9]">
              {book.centralArgument}
            </p>
          </div>

          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Detailed Summary
            </h2>
            <p className="mt-3 font-editorial-body text-lg leading-relaxed text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
              {book.detailedSummary}
            </p>
          </div>
        </section>

        {/* Chapter-Wise Analysis */}
        <section className="mt-14">
          <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-3 dark:border-[var(--color-rule-dark)]">
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Chapter-Wise Analysis
            </h2>
            <span className="text-xs text-[var(--color-ink-subtle)]">
              {book.chapters.length} Chapters Catalogued
            </span>
          </div>
          <div className="mt-4 divide-y divide-[var(--color-rule)] dark:divide-[var(--color-rule-dark)]">
            {book.chapters.map((ch) => (
              <div key={ch.chapterNumber} className="py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif-display text-xl font-medium text-[var(--color-ink)] dark:text-[#EAE7E1]">
                    <span className="mr-2 text-sm font-sans text-[var(--color-ink-subtle)]">
                      {String(ch.chapterNumber).padStart(2, '0')}
                    </span>
                    {ch.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    {ch.pageRange && (
                      <span className="text-[11px] text-[var(--color-ink-subtle)]">
                        {ch.pageRange}
                      </span>
                    )}
                    <VerificationBadge status={ch.status} />
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                  {ch.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interconnected Concepts & Philosophers (FR-07) */}
        <section className="mt-14 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-rule)] p-6 dark:border-[var(--color-rule-dark)]">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              Key Philosophical Concepts
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {concepts.map((c) => (
                <Link
                  key={c.id}
                  to={`/concepts/${c.id}`}
                  className="rounded-full border border-[var(--color-rule)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] dark:border-[var(--color-rule-dark)] dark:text-[#EAE7E1]"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--color-rule)] p-6 dark:border-[var(--color-rule-dark)]">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              Referenced Philosophers
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {scholars.map((s) => (
                <Link
                  key={s.id}
                  to={`/influences/${s.id}`}
                  className="rounded-full border border-[var(--color-rule)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] dark:border-[var(--color-rule-dark)] dark:text-[#EAE7E1]"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Quotations & Arguments */}
        {quotes.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Key Formulations & Quotations
            </h2>
            <div className="mt-6 space-y-6">
              {quotes.map((q) => (
                <QuoteCard key={q.id} quote={q} />
              ))}
            </div>
          </section>
        )}

        {/* Related Books & Articles */}
        <section className="mt-14 grid gap-8 md:grid-cols-2 border-t border-[var(--color-rule)] pt-10 dark:border-[var(--color-rule-dark)]">
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              Related Books
            </h2>
            <ul className="mt-4 space-y-3">
              {relatedBooks.map((rb) => (
                <li key={rb.id}>
                  <Link
                    to={`/books/${rb.id}`}
                    className="inline-flex items-center gap-2 font-serif-display text-lg font-medium hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                    {rb.title} ({rb.publicationYear})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              Related Articles & Reviews
            </h2>
            <ul className="mt-4 space-y-3">
              {relatedArticles.map((ra) => (
                <li key={ra.id}>
                  <a
                    href={ra.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                  >
                    {ra.title}
                    <ExternalLink className="h-3 w-3 text-[var(--color-ink-subtle)]" />
                  </a>
                  <p className="text-xs text-[var(--color-ink-muted)]">
                    {ra.category} · {ra.publicationVenue}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Source References */}
        <section className="mt-12 border-t border-[var(--color-rule)] pt-8 dark:border-[var(--color-rule-dark)]">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
            Bibliographic References
          </h2>
          <ul className="mt-3 space-y-1.5 text-xs text-[var(--color-ink-muted)] dark:text-[#A5A199]">
            {book.sourceReferences.map((ref) => (
              <li key={ref}>{ref}</li>
            ))}
          </ul>
        </section>
      </article>
    </PageTransition>
  );
}
