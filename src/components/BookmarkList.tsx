"use client";

import type { Article } from "@/types/article";
import ArticleGrid from "@/components/ArticleGrid";
import EmptyState from "@/components/EmptyState";
import { useBookmarks } from "@/components/BookmarkProvider";

interface BookmarkListProps {
  articles: Article[];
}

// Client Component: it must read the bookmarks held in client-side state.
export default function BookmarkList({ articles }: BookmarkListProps) {
  const { bookmarks } = useBookmarks();
  const saved = articles.filter((article) => bookmarks.includes(article.id));

  if (saved.length === 0) {
    return <EmptyState title="No bookmarks yet" message="Use the Save button on any article to add it to this list." />;
  }
  return <ArticleGrid articles={saved} />;
}
