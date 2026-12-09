import { ArrowRight, BookOpen, FileText, Lightbulb, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition, SectionHeading, VerificationBadge } from '../components/EditorialPrimitives';
import { articles, books, concepts, scholars } from '../utils/archive';

export function HomePage() {
  const featuredBooks = books.filter((b) => b.featured);
  const recentBooks = books.filter((b) => b.recentlyAdded).slice(0, 3);
  const recentArticles = articles.filter((a) => a.recentlyAdded).slice(0, 3);
  const themes = Array.from(new Set(concepts.map((c) => c.theme)));

  return (
    <PageTransition>
      {/* Hero / Editorial Introduction (FR-01) */}
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-20">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
            Digital Literary & Philosophical Archive
          </p>
          <h1 className="mt-4 font-serif-display text-5xl font-semibold leading-[1.08] tracking-tight text-[var(--color-ink)] sm:text-6xl dark:text-[#F2EFE9]">
            HAN: A Philosophical Archive
          </h1>
          <p className="mt-6 font-editorial-body text-xl leading-relaxed text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
            A structured digital library documenting, analyzing, and interconnecting the
            philosophical works of <strong className="font-medium text-[var(--color-ink)] dark:text-[#EAE7E1]">Byung-Chul Han</strong>—from
            the achievement society and digital panopticism to the disappearance of rituals and the
            defense of contemplative stillness.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/books"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-ivory)] transition-opacity hover:opacity-90 dark:bg-[#EAE7E1] dark:text-[#121211]"
            >
              Explore Books
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/concepts"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink-muted)] dark:border-[var(--color-rule-dark)] dark:text-[#EAE7E1]"
            >
              Browse Concepts
            </Link>
          </div>
        </div>

        {/* Archive Architecture Quick Links */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              to: '/books',
              icon: BookOpen,
              count: `${books.length} Volumes`,
              title: 'Books Library',
              desc: 'Central arguments, chapter analyses, and edition metadata.',
            },
            {
              to: '/concepts',
              icon: Lightbulb,
              count: `${concepts.length} Concepts`,
              title: 'Philosophical Concepts',
              desc: 'Core diagnoses from Burnout Society to Vita Contemplativa.',
            },
            {
              to: '/influences',
              icon: Users,
              count: `${scholars.length} Thinkers`,
              title: 'Intellectual Influences',
              desc: 'Heidegger, Foucault, Arendt, Benjamin, Nietzsche, and Hegel.',
            },
            {
              to: '/articles',
              icon: FileText,
              count: `${articles.length} Entries`,
              title: 'Articles & Essays',
              desc: 'Critical discussions, book reviews, and interviews.',
            },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group rounded-xl border border-[var(--color-rule)] bg-[var(--color-ivory-muted)]/40 p-5 transition-colors hover:border-[var(--color-ink-muted)] dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)]/60 dark:hover:border-[#5C5954]"
            >
              <div className="flex items-center justify-between">
                <item.icon className="h-4 w-4 text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]" />
                <span className="text-[11px] font-medium text-[var(--color-ink-subtle)]">
                  {item.count}
                </span>
              </div>
              <h2 className="mt-4 font-serif-display text-xl font-semibold text-[var(--color-ink)] group-hover:underline dark:text-[#F2EFE9]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                {item.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Books */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionHeading
          eyebrow="Selected Works"
          title="Featured Volumes"
          description="Foundational texts tracing the transition from disciplinary power to neoliberal self-exploitation and digital transparency."
          action={
            <Link
              to="/books"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent)] hover:underline dark:text-[var(--color-accent-dark)]"
            >
              All {books.length} Books <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {featuredBooks.map((book) => (
            <Link
              key={book.id}
              to={`/books/${book.id}`}
              className="group flex flex-col rounded-xl border border-[var(--color-rule)] p-5 transition-all hover:border-[var(--color-ink-muted)] dark:border-[var(--color-rule-dark)] dark:hover:border-[#5C5954]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[var(--color-ivory-muted)] dark:bg-[#23221F]">
                <img
                  src={book.coverImage}
                  alt={`Cover of ${book.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-5 flex items-center justify-between text-[11px] text-[var(--color-ink-muted)]">
                <span>{book.publicationYear}</span>
                <span className="italic">{book.originalTitle}</span>
              </div>
              <h3 className="mt-1.5 font-serif-display text-2xl font-semibold text-[var(--color-ink)] group-hover:underline dark:text-[#F2EFE9]">
                {book.title}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                {book.shortDescription}
              </p>
              <div className="mt-4 pt-3 border-t border-[var(--color-rule)] dark:border-[var(--color-rule-dark)]">
                <VerificationBadge status={book.verificationStatus} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Major Philosophical Themes */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionHeading
          eyebrow="Conceptual Index"
          title="Major Philosophical Themes"
          description="Interconnected concepts organized across five recurring thematic inquiries in Han's writings."
          action={
            <Link
              to="/concepts"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent)] hover:underline dark:text-[var(--color-accent-dark)]"
            >
              View All Concepts <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {themes.map((theme) => {
            const themeConcepts = concepts.filter((c) => c.theme === theme);
            return (
              <div
                key={theme}
                className="rounded-xl border border-[var(--color-rule)] p-6 dark:border-[var(--color-rule-dark)]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
                  {theme}
                </p>
                <ul className="mt-4 space-y-3">
                  {themeConcepts.map((c) => (
                    <li key={c.id}>
                      <Link
                        to={`/concepts/${c.id}`}
                        className="group block"
                      >
                        <span className="font-serif-display text-xl font-medium text-[var(--color-ink)] group-hover:underline dark:text-[#EAE7E1]">
                          {c.name}
                        </span>
                        <p className="mt-0.5 text-xs text-[var(--color-ink-muted)] line-clamp-2 dark:text-[#A5A199]">
                          {c.definition}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recently Added Content */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionHeading
          eyebrow="Archive Updates"
          title="Recently Added Entries"
          description="Newly catalogued volumes and critical essays awaiting primary-source edition verification."
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
              Recent Books
            </h3>
            <div className="mt-4 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] dark:divide-[var(--color-rule-dark)] dark:border-[var(--color-rule-dark)]">
              {recentBooks.map((book) => (
                <Link
                  key={book.id}
                  to={`/books/${book.id}`}
                  className="flex items-center justify-between py-4 group"
                >
                  <div>
                    <p className="font-serif-display text-xl font-medium text-[var(--color-ink)] group-hover:underline dark:text-[#EAE7E1]">
                      {book.title}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {book.originalTitle} · {book.publicationYear}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[var(--color-ink-subtle)] group-hover:translate-x-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
              Recent Articles & Reviews
            </h3>
            <div className="mt-4 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] dark:divide-[var(--color-rule-dark)] dark:border-[var(--color-rule-dark)]">
              {recentArticles.map((art) => (
                <Link
                  key={art.id}
                  to="/articles"
                  className="flex items-center justify-between py-4 group"
                >
                  <div className="pr-4">
                    <p className="font-serif-display text-xl font-medium text-[var(--color-ink)] group-hover:underline dark:text-[#EAE7E1]">
                      {art.title}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {art.category} · {art.publicationVenue} ({art.publicationDate})
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-ink-subtle)] group-hover:translate-x-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
