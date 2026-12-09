import { Bookmark, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useArchive } from '../context/ArchiveContext';
import { useReadingProgress } from '../hooks/useReadingProgress';
import { BookmarksDrawer } from './BookmarksDrawer';
import { SearchModal } from './SearchModal';

const NAV_LINKS = [
  { to: '/books', label: 'Books' },
  { to: '/concepts', label: 'Concepts' },
  { to: '/influences', label: 'Influences' },
  { to: '/articles', label: 'Articles' },
  { to: '/about', label: 'About' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { theme, toggleTheme, openSearch, openBookmarks, bookmarks } = useArchive();
  const progress = useReadingProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-ivory)] text-[var(--color-ink)] transition-colors duration-300 dark:bg-[var(--color-obsidian)] dark:text-[#EAE7E1]">
      {/* Reading progress indicator (FR-09) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[var(--color-accent)] transition-[width] duration-150 ease-out dark:bg-[var(--color-accent-dark)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Minimalist Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--color-rule)] bg-[var(--color-ivory)]/92 backdrop-blur-md dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian)]/92">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="flex items-baseline gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded"
          >
            <span className="font-serif-display text-2xl font-semibold tracking-wider text-[var(--color-ink)] dark:text-[#F2EFE9]">
              HAN
            </span>
            <span className="hidden text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)] sm:inline dark:text-[#9A968E]">
              A Philosophical Archive
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'font-semibold text-[var(--color-ink)] underline decoration-[var(--color-accent)] underline-offset-8 dark:text-[#F2EFE9] dark:decoration-[var(--color-accent-dark)]'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] dark:text-[#A5A199] dark:hover:text-[#F2EFE9]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search archive (Ctrl+K)"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] px-3 py-1.5 text-xs text-[var(--color-ink-muted)] hover:border-[var(--color-ink-muted)] hover:text-[var(--color-ink)] dark:border-[var(--color-rule-dark)] dark:text-[#A5A199] dark:hover:border-[#6F6B64] dark:hover:text-[#F2EFE9] cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline rounded bg-[var(--color-ivory-muted)] px-1.5 py-0.5 text-[10px] font-mono text-[var(--color-ink-subtle)] dark:bg-[#252421]">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={openBookmarks}
              aria-label={`Open bookmarks (${bookmarks.length} saved)`}
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[var(--color-rule)] p-2 sm:px-3 sm:py-1.5 text-xs text-[var(--color-ink-muted)] hover:border-[var(--color-ink-muted)] hover:text-[var(--color-ink)] dark:border-[var(--color-rule-dark)] dark:text-[#A5A199] dark:hover:border-[#6F6B64] dark:hover:text-[#F2EFE9] cursor-pointer"
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Saved</span>
              {bookmarks.length > 0 && (
                <span className="ml-0.5 rounded-full bg-[var(--color-accent)] px-1.5 py-0.2 text-[10px] font-semibold text-white dark:bg-[var(--color-accent-dark)] dark:text-black">
                  {bookmarks.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="rounded-full border border-[var(--color-rule)] p-2 text-[var(--color-ink-muted)] hover:border-[var(--color-ink-muted)] hover:text-[var(--color-ink)] dark:border-[var(--color-rule-dark)] dark:text-[#A5A199] dark:hover:border-[#6F6B64] dark:hover:text-[#F2EFE9] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="rounded-full border border-[var(--color-rule)] p-2 text-[var(--color-ink-muted)] md:hidden dark:border-[var(--color-rule-dark)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-[var(--color-rule)] bg-[var(--color-ivory)] px-5 py-4 md:hidden dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian)]"
          >
            <div className="flex flex-col space-y-3">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-xs uppercase tracking-[0.16em] py-1 ${
                      isActive
                        ? 'font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]'
                        : 'text-[var(--color-ink-muted)] dark:text-[#A5A199]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="mt-20 border-t border-[var(--color-rule)] bg-[var(--color-ivory-muted)]/50 dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)]/50">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="font-serif-display text-2xl font-semibold tracking-wider text-[var(--color-ink)] dark:text-[#F2EFE9]">
                HAN
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                An independent digital knowledge archive dedicated to documenting, exploring, and
                connecting the philosophical works of Byung-Chul Han.
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                Archive Sections
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="hover:text-[var(--color-ink)] hover:underline dark:hover:text-[#F2EFE9]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                Scholarly Verification Policy
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                Every entry distinguishes between direct quotations, author arguments, and editorial
                interpretation. Page-level citations remain marked as awaiting source until verified
                against uploaded editions.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--color-rule)] pt-6 text-[11px] text-[var(--color-ink-subtle)] sm:flex-row sm:items-center dark:border-[var(--color-rule-dark)]">
            <span>HAN: A Philosophical Archive · Edition 1.0</span>
            <span>Books → Concepts → Philosophers → Quotations → Articles</span>
          </div>
        </div>
      </footer>

      <SearchModal />
      <BookmarksDrawer />
    </div>
  );
}
