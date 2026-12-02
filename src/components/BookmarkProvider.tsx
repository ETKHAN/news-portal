"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

interface BookmarkContextValue {
  bookmarks: string[];
  toggleBookmark: (articleId: string) => void;
  isBookmarked: (articleId: string) => boolean;
}

const STORAGE_KEY = "daily-chronicle-bookmarks";
const EMPTY_BOOKMARKS: string[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null | undefined;
let cachedParsed: string[] = EMPTY_BOOKMARKS;

function getBookmarksSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_BOOKMARKS;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedParsed;
  cachedRaw = raw;
  if (!raw) {
    cachedParsed = EMPTY_BOOKMARKS;
    return cachedParsed;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    cachedParsed =
      Array.isArray(parsed) && parsed.every((item) => typeof item === "string")
        ? parsed
        : EMPTY_BOOKMARKS;
  } catch {
    cachedParsed = EMPTY_BOOKMARKS;
  }
  return cachedParsed;
}

function getServerBookmarksSnapshot(): string[] {
  return EMPTY_BOOKMARKS;
}

function subscribeToBookmarks(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function emitBookmarkChange() {
  for (const listener of listeners) listener();
}

const BookmarkContext = createContext<BookmarkContextValue | null>(null);

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const bookmarks = useSyncExternalStore(
    subscribeToBookmarks,
    getBookmarksSnapshot,
    getServerBookmarksSnapshot
  );

  function toggleBookmark(articleId: string) {
    const current = getBookmarksSnapshot();
    const next = current.includes(articleId)
      ? current.filter((id) => id !== articleId)
      : [...current, articleId];
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = next;
    emitBookmarkChange();
  }

  function isBookmarked(articleId: string) {
    return bookmarks.includes(articleId);
  }

  return (
    <BookmarkContext.Provider value={{ bookmarks, toggleBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);
  if (!context) throw new Error("useBookmarks must be used inside BookmarkProvider");
  return context;
}