import { motion } from 'framer-motion';
import { Bookmark, CheckCircle2, Clock } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useArchive } from '../context/ArchiveContext';
import type { BookmarkItem, Quote, VerificationStatus } from '../types/archive';
import { formatEpistemicLayer, getBookById } from '../utils/archive';

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  if (status === 'verified') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/20 bg-emerald-50/70 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-950/40 dark:text-emerald-300">
        <CheckCircle2 className="h-3 w-3" />
        Verified Against Edition
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-rule)] bg-[var(--color-ivory-muted)] px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[var(--color-ink-muted)] dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)] dark:text-[#A5A199]">
      <Clock className="h-3 w-3" />
      Awaiting Uploaded Edition
    </span>
  );
}

export function BookmarkButton({
  item,
  className = '',
}: {
  item: Omit<BookmarkItem, 'savedAt'>;
  className?: string;
}) {
  const { isBookmarked, toggleBookmark } = useArchive();
  const saved = isBookmarked(item.id, item.type);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark(item);
      }}
      aria-label={saved ? `Remove ${item.title} from bookmarks` : `Bookmark ${item.title}`}
      aria-pressed={saved}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
        saved
          ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)] dark:border-[var(--color-accent-dark)] dark:bg-[var(--color-accent-dark)]/15 dark:text-[var(--color-accent-dark)]'
          : 'border-[var(--color-rule)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink-muted)] hover:text-[var(--color-ink)] dark:border-[var(--color-rule-dark)] dark:text-[#A5A199] dark:hover:border-[#6F6B64] dark:hover:text-[#EAE7E1]'
      } ${className}`}
    >
      <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
      <span>{saved ? 'Saved' : 'Bookmark'}</span>
    </button>
  );
}

export function QuoteCard({ quote }: { quote: Quote }) {
  const book = getBookById(quote.bookId);

  return (
    <blockquote className="border-l-2 border-[var(--color-accent)] pl-5 py-1 dark:border-[var(--color-accent-dark)]">
      <p className="font-editorial-body text-lg leading-relaxed italic text-[var(--color-ink)] dark:text-[#EAE7E1]">
        “{quote.text}”
      </p>
      <footer className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--color-ink-muted)] dark:text-[#A5A199]">
        {book && (
          <Link
            to={`/books/${book.id}`}
            className="font-medium text-[var(--color-ink)] underline decoration-[var(--color-rule)] underline-offset-4 hover:decoration-[var(--color-accent)] dark:text-[#EAE7E1] dark:decoration-[var(--color-rule-dark)]"
          >
            {book.title} ({book.publicationYear})
          </Link>
        )}
        <span>·</span>
        <span className="uppercase tracking-wider text-[10px] font-semibold text-[var(--color-accent)] dark:text-[var(--color-accent-dark)]">
          {formatEpistemicLayer(quote.epistemicLayer)}
        </span>
        <span>·</span>
        <span>{quote.pageReference}</span>
      </footer>
      {quote.editionNote && (
        <p className="mt-1.5 text-[11px] text-[var(--color-ink-subtle)] dark:text-[#7D7971]">
          {quote.editionNote}
        </p>
      )}
    </blockquote>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--color-rule)] pb-5 dark:border-[var(--color-rule-dark)]">
      <div>
        {eyebrow && (
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-ink-muted)] dark:text-[#9A968E]">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 font-serif-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl dark:text-[#F2EFE9]">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)] dark:text-[#A5A199]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
