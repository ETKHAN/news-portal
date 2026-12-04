import { cache } from "react";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/api";
import type { Article } from "@/types/article";
import type { ArticleInput, listQuerySchema } from "@/lib/validation";
import type { z } from "zod";

// Data access layer: pages, Server Actions and API routes all use these functions.

const include = { category: true, tags: true } satisfies Prisma.ArticleInclude;
type ArticleRow = Prisma.ArticleGetPayload<{ include: typeof include }>;

const isObjectId = (id: string) => /^[0-9a-f]{24}$/i.test(id);

// Database row -> the Article shape the existing components already use.
function toArticle(a: ArticleRow): Article {
  return {
    id: a.id,
    title: a.title,
    excerpt: a.excerpt,
    content: a.content.split(/\n{2,}/),
    category: a.category.name,
    categoryId: a.categoryId,
    author: a.byline,
    publishedAt: a.publishedAt.toISOString().slice(0, 10),
    readTime: a.readTime,
    image: a.image,
    featured: a.featured,
    tags: a.tags.map((t) => t.name)
  };
}

export async function getArticles(query: Partial<z.output<typeof listQuerySchema>> = {}) {
  const { q, category, sort = "newest", page = 1, limit = 10 } = query;
  const where: Prisma.ArticleWhereInput = {};
  if (category) where.category = { name: category };
  if (q) {
    const contains = { contains: q, mode: "insensitive" as const };
    where.OR = [{ title: contains }, { excerpt: contains }, { byline: contains }];
  }
  const [rows, total] = await Promise.all([
    prisma.article.findMany({
      where,
      include,
      orderBy: { publishedAt: sort === "oldest" ? "asc" : "desc" },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.article.count({ where })
  ]);
  return { articles: rows.map(toArticle), total, page, pages: Math.max(1, Math.ceil(total / limit)) };
}

export const getArticleById = cache(async (id: string): Promise<Article | null> => {
  if (!isObjectId(id)) return null;
  const row = await prisma.article.findUnique({ where: { id }, include });
  return row ? toArticle(row) : null;
});

export function getCategories() {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
}

const readTimeOf = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));
const tagOps = (tags: string[]) => tags.map((name) => ({ where: { name }, create: { name } }));

async function assertCategory(id: string) {
  if (!(await prisma.category.findUnique({ where: { id }, select: { id: true } }))) {
    throw new HttpError(400, "Category not found");
  }
}

export async function createArticle(data: ArticleInput, author: { id: string; name?: string | null }) {
  await assertCategory(data.categoryId);
  const row = await prisma.article.create({
    data: {
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      featured: data.featured,
      readTime: readTimeOf(data.content),
      byline: author.name ?? "Chronicle Desk",
      categoryId: data.categoryId,
      authorId: author.id,
      tags: { connectOrCreate: tagOps(data.tags) }
    },
    include
  });
  return toArticle(row);
}

export async function updateArticle(id: string, data: ArticleInput) {
  if (!isObjectId(id) || !(await prisma.article.findUnique({ where: { id }, select: { id: true } }))) {
    throw new HttpError(404, "Article not found");
  }
  await assertCategory(data.categoryId);
  await prisma.article.update({ where: { id }, data: { tags: { set: [] } } }); // reset, then re-add below
  const row = await prisma.article.update({
    where: { id },
    data: {
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      featured: data.featured,
      readTime: readTimeOf(data.content),
      categoryId: data.categoryId,
      tags: { connectOrCreate: tagOps(data.tags) }
    },
    include
  });
  return toArticle(row);
}

export async function deleteArticle(id: string) {
  if (!isObjectId(id) || !(await prisma.article.findUnique({ where: { id }, select: { id: true } }))) {
    throw new HttpError(404, "Article not found");
  }
  await prisma.article.delete({ where: { id } }); // bookmarks are removed by onDelete: Cascade
}

