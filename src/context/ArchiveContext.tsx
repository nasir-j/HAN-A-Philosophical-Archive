import { createContext, useContext, useState, type ReactNode } from 'react';
import { useBookmarks } from '../hooks/useBookmarks';
import { useTheme } from '../hooks/useTheme';
import type { BookmarkItem } from '../types/archive';

interface ArchiveContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  bookmarks: BookmarkItem[];
  isBookmarked: (id: string, type: BookmarkItem['type']) => boolean;
  toggleBookmark: (item: Omit<BookmarkItem, 'savedAt'>) => void;
  removeBookmark: (id: string, type: BookmarkItem['type']) => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isBookmarksOpen: boolean;
  openBookmarks: () => void;
  closeBookmarks: () => void;
}

const ArchiveContext = createContext<ArchiveContextValue | null>(null);

export function ArchiveProvider({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const { bookmarks, isBookmarked, toggleBookmark, removeBookmark } = useBookmarks();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);

  return (
    <ArchiveContext.Provider
      value={{
        theme,
        toggleTheme,
        bookmarks,
        isBookmarked,
        toggleBookmark,
        removeBookmark,
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        isBookmarksOpen,
        openBookmarks: () => setIsBookmarksOpen(true),
        closeBookmarks: () => setIsBookmarksOpen(false),
      }}
    >
      {children}
    </ArchiveContext.Provider>
  );
}

export function useArchive() {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error('useArchive must be used within ArchiveProvider');
  return ctx;
}
