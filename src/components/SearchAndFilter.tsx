"use client";

import { useMemo, useState } from "react";
import type { Article, ArticleCategory } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface SearchAndFilterProps {
  articles: Article[];
}

const categories: Array<"All" | ArticleCategory> = [
  "All", "World", "Pakistan", "Technology", "Business", "Science", "Sports", "Culture"
];

export default function SearchAndFilter({ articles }: SearchAndFilterProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [sort, setSort] = useState("newest");

  const filteredArticles = useMemo(() => {
    return articles
      .filter((article) => {
        const text = `${article.title} ${article.excerpt} ${article.author}`.toLowerCase();
        return text.includes(query.toLowerCase());
      })
      .filter((article) => category === "All" || article.category === category)
      .sort((a, b) => sort === "oldest"
        ? a.publishedAt.localeCompare(b.publishedAt)
        : b.publishedAt.localeCompare(a.publishedAt));
  }, [articles, query, category, sort]);

  return (
    <div>
      <div className="mb-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_220px_180px]">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-600">Search articles</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title or keyword..." className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-amber-600" />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-600">Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value as (typeof categories)[number])} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-600">
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-600">Sort by</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-600">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
      </div>

      <p className="mb-5 text-sm text-slate-500">{filteredArticles.length} article(s) found</p>
      {filteredArticles.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500">
          No articles match your search. Try another keyword or category.
        </div>
      )}
    </div>
  );
}