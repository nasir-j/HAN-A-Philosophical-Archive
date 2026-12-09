import { useCallback, useEffect, useState } from 'react';
import type { BookmarkItem } from '../types/archive';

const BOOKMARKS_KEY = 'han-archive-bookmarks';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? (JSON.parse(raw) as BookmarkItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  const isBookmarked = useCallback(
    (id: string, type: BookmarkItem['type']) =>
      bookmarks.some((item) => item.id === id && item.type === type),
    [bookmarks]
  );

  const toggleBookmark = useCallback((item: Omit<BookmarkItem, 'savedAt'>) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.id === item.id && b.type === item.type);
      if (exists) {
        return prev.filter((b) => !(b.id === item.id && b.type === item.type));
      }
      return [{ ...item, savedAt: new Date().toISOString() }, ...prev];
    });
  }, []);

  const removeBookmark = useCallback((id: string, type: BookmarkItem['type']) => {
    setBookmarks((prev) => prev.filter((b) => !(b.id === id && b.type === type)));
  }, []);

  return { bookmarks, isBookmarked, toggleBookmark, removeBookmark };
}
