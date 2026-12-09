import { Bookmark, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useArchive } from '../context/ArchiveContext';

export function BookmarksDrawer() {
  const { isBookmarksOpen, closeBookmarks, bookmarks, removeBookmark } = useArchive();

  if (!isBookmarksOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Bookmarks"
      onClick={closeBookmarks}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--color-rule)] bg-[var(--color-ivory)] shadow-2xl dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-rule)] px-6 py-4 dark:border-[var(--color-rule-dark)]">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]" />
            <h2 className="font-serif-display text-xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Reading Bookmarks
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBookmarks}
            aria-label="Close bookmarks"
            className="rounded-md p-1.5 text-[var(--color-ink-muted)] hover:bg-[var(--color-ivory-muted)] dark:hover:bg-[#2A2926] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {bookmarks.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif-display text-lg text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                Your reading shelf is empty.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-subtle)]">
                Bookmark books, philosophical concepts, or scholars to return to them quickly while reading.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--color-rule)] dark:divide-[var(--color-rule-dark)]">
              {bookmarks.map((item) => (
                <li key={`${item.type}-${item.id}`} className="flex items-start justify-between gap-3 py-4">
                  <Link to={item.path} onClick={closeBookmarks} className="group flex-1">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
                      {item.type}
                    </span>
                    <p className="mt-0.5 font-serif-display text-lg font-medium text-[var(--color-ink)] group-hover:underline dark:text-[#EAE7E1]">
                      {item.title}
                    </p>
                    {item.subtitle && (
                      <p className="mt-0.5 text-xs text-[var(--color-ink-muted)] dark:text-[#A5A199]">
                        {item.subtitle}
                      </p>
                    )}
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeBookmark(item.id, item.type)}
                    aria-label={`Remove ${item.title}`}
                    className="mt-1 rounded p-1.5 text-[var(--color-ink-subtle)] hover:bg-[var(--color-ivory-muted)] hover:text-red-600 dark:hover:bg-[#2A2926] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
