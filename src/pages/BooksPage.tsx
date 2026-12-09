import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkButton,
  PageTransition,
  SectionHeading,
  VerificationBadge,
} from '../components/EditorialPrimitives';
import { books } from '../utils/archive';

export function BooksPage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(books.map((b) => b.category)))],
    []
  );
  const years = useMemo(
    () => ['All', ...Array.from(new Set(books.map((b) => String(b.publicationYear)))).sort()],
    []
  );

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
      const matchesYear = selectedYear === 'All' || String(b.publicationYear) === selectedYear;
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.originalTitle.toLowerCase().includes(q) ||
        b.shortDescription.toLowerCase().includes(q) ||
        b.centralArgument.toLowerCase().includes(q);
      return matchesCategory && matchesYear && matchesQuery;
    });
  }, [query, selectedCategory, selectedYear]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionHeading
          eyebrow="Library Catalogue"
          title="Books by Byung-Chul Han"
          description="Search and filter Han's published monographs by title, category, or original publication year."
        />

        {/* Search & Filters (FR-06) */}
        <div className="mt-8 grid gap-4 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-subtle)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, German original, or argument..."
              aria-label="Search books"
              className="w-full rounded-lg border border-[var(--color-rule)] bg-transparent py-2.5 pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-accent)] focus:outline-none dark:border-[var(--color-rule-dark)] dark:text-[#EAE7E1]"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="w-full rounded-lg border border-[var(--color-rule)] bg-[var(--color-ivory)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)] dark:text-[#EAE7E1]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              aria-label="Filter by publication year"
              className="w-full rounded-lg border border-[var(--color-rule)] bg-[var(--color-ivory)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)] dark:text-[#EAE7E1]"
            >
              {years.map((yr) => (
                <option key={yr} value={yr}>
                  {yr === 'All' ? 'All Years' : yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results */}
        {filteredBooks.length === 0 ? (
          <p className="py-16 text-center text-sm text-[var(--color-ink-muted)]">
            No books match your current search or filter criteria.
          </p>
        ) : (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                className="flex flex-col rounded-xl border border-[var(--color-rule)] p-5 transition-colors hover:border-[var(--color-ink-muted)] dark:border-[var(--color-rule-dark)] dark:hover:border-[#5C5954]"
              >
                <Link to={`/books/${book.id}`} className="group block">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[var(--color-ivory-muted)] dark:bg-[#23221F]">
                    <img
                      src={book.coverImage}
                      alt={`Cover of ${book.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-[var(--color-ink-muted)]">
                    <span>{book.publicationYear}</span>
                    <span>{book.category}</span>
                  </div>
                  <h2 className="mt-1.5 font-serif-display text-2xl font-semibold text-[var(--color-ink)] group-hover:underline dark:text-[#F2EFE9]">
                    {book.title}
                  </h2>
                  <p className="text-xs italic text-[var(--color-ink-muted)]">
                    {book.originalTitle}
                  </p>
                </Link>

                <p className="mt-3 flex-1 text-xs leading-relaxed text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                  {book.shortDescription}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-rule)] pt-4 dark:border-[var(--color-rule-dark)]">
                  <VerificationBadge status={book.verificationStatus} />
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
              </article>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
