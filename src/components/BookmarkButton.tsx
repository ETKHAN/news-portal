"use client";

import { useBookmarks } from "@/components/BookmarkProvider";

interface BookmarkButtonProps {
  articleId: string;
}

export default function BookmarkButton({ articleId }: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(articleId);

  return (
    <button
      type="button"
      onClick={() => toggleBookmark(articleId)}
      aria-pressed={saved}
      aria-label={saved ? "Remove bookmark" : "Add bookmark"}
      className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-amber-500 hover:text-amber-800"
    >
      {saved ? "★ Saved" : "☆ Save"}
    </button>
  );
}