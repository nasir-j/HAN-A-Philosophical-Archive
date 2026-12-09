import { ArrowRight, BookOpen, FileText, Lightbulb, Search, Users, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useArchive } from '../context/ArchiveContext';
import { articles, books, concepts, scholars } from '../utils/archive';

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useArchive();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isSearchOpen) closeSearch();
      } else if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        books: books.slice(0, 3),
        concepts: concepts.slice(0, 4),
        scholars: scholars.slice(0, 3),
        articles: articles.slice(0, 2),
      };
    }
    return {
      books: books.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.originalTitle.toLowerCase().includes(q) ||
          b.shortDescription.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      ),
      concepts: concepts.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.germanTerm && c.germanTerm.toLowerCase().includes(q)) ||
          c.definition.toLowerCase().includes(q) ||
          c.theme.toLowerCase().includes(q)
      ),
      scholars: scholars.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.tradition.toLowerCase().includes(q) ||
          s.relationshipToHan.toLowerCase().includes(q)
      ),
      articles: articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  if (!isSearchOpen) return null;

  const totalCount =
    results.books.length +
    results.concepts.length +
    results.scholars.length +
    results.articles.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search the Archive"
      onClick={closeSearch}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[var(--color-rule)] bg-[var(--color-ivory)] shadow-2xl dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-rule)] px-4 py-3.5 dark:border-[var(--color-rule-dark)]">
          <Search className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search books, concepts, philosophers, or articles..."
            className="w-full bg-transparent text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:outline-none dark:text-[#EAE7E1]"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="rounded-md p-1 text-[var(--color-ink-muted)] hover:bg-[var(--color-ivory-muted)] dark:hover:bg-[#2A2926] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-6">
          {totalCount === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--color-ink-muted)] dark:text-[#A5A199]">
              No archive entries match “{query}”.
            </p>
          ) : (
            <>
              {results.books.length > 0 && (
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-muted)]">
                    <BookOpen className="h-3.5 w-3.5" /> Books
                  </p>
                  <div className="space-y-1">
                    {results.books.map((b) => (
                      <Link
                        key={b.id}
                        to={`/books/${b.id}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-[var(--color-ivory-muted)] dark:hover:bg-[#252421]"
                      >
                        <div>
                          <span className="font-medium text-[var(--color-ink)] dark:text-[#EAE7E1]">
                            {b.title}
                          </span>
                          <span className="ml-2 text-xs italic text-[var(--color-ink-muted)]">
                            {b.originalTitle} ({b.publicationYear})
                          </span>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--color-ink-subtle)]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.concepts.length > 0 && (
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-muted)]">
                    <Lightbulb className="h-3.5 w-3.5" /> Philosophical Concepts
                  </p>
                  <div className="space-y-1">
                    {results.concepts.map((c) => (
                      <Link
                        key={c.id}
                        to={`/concepts/${c.id}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-[var(--color-ivory-muted)] dark:hover:bg-[#252421]"
                      >
                        <div>
                          <span className="font-medium text-[var(--color-ink)] dark:text-[#EAE7E1]">
                            {c.name}
                          </span>
                          <span className="ml-2 text-xs text-[var(--color-ink-muted)]">
                            {c.theme}
                          </span>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--color-ink-subtle)]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.scholars.length > 0 && (
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-muted)]">
                    <Users className="h-3.5 w-3.5" /> Intellectual Influences
                  </p>
                  <div className="space-y-1">
                    {results.scholars.map((s) => (
                      <Link
                        key={s.id}
                        to={`/influences/${s.id}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-[var(--color-ivory-muted)] dark:hover:bg-[#252421]"
                      >
                        <div>
                          <span className="font-medium text-[var(--color-ink)] dark:text-[#EAE7E1]">
                            {s.name}
                          </span>
                          <span className="ml-2 text-xs text-[var(--color-ink-muted)]">
                            {s.tradition}
                          </span>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--color-ink-subtle)]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.articles.length > 0 && (
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-muted)]">
                    <FileText className="h-3.5 w-3.5" /> Articles & Essays
                  </p>
                  <div className="space-y-1">
                    {results.articles.map((a) => (
                      <Link
                        key={a.id}
                        to="/articles"
                        onClick={closeSearch}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-[var(--color-ivory-muted)] dark:hover:bg-[#252421]"
                      >
                        <div>
                          <span className="font-medium text-[var(--color-ink)] dark:text-[#EAE7E1]">
                            {a.title}
                          </span>
                          <span className="ml-2 text-xs text-[var(--color-ink-muted)]">
                            {a.category}
                          </span>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--color-ink-subtle)]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
