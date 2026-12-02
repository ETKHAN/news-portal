import { articles } from "@/data/articles";
import type { Article } from "@/types/article";

// Data access layer. Pages only talk to these functions, never to the mock
// data directly. When the backend is added, replace the bodies with
// database or API calls and the pages keep working unchanged.

export async function getArticles(): Promise<Article[]> {
  return articles;
}

export async function getArticleById(id: string): Promise<Article | null> {
  return articles.find((article) => article.id === id) ?? null;
}
