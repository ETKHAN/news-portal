# The Daily Chronicle — News Portal

![The Daily Chronicle Preview](docs/screenshot.png)

## Course Information
- **Course:** CS4032 — Web Programming
- **Assignment:** Assignment 03 — Fall 2026

## Group Information
- **Group:** G04
- **Topic:** 50 — News Portal
- **Section:** BCY-5A, BCY-5C

## Members
1. Etizaz Ali — 24i-2118
2. M. Huzaifah Durrani — 24i-2107
3. Abdul Moiz — 24i-2006

## Project Description
The Daily Chronicle is a modern news portal built using Next.js, React, TypeScript and Tailwind CSS.
It allows users to explore news articles, search and filter by category, read detailed articles, and manage bookmarked stories.

## Technologies
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS

## How to Run
```bash
npm install
npm run dev
```

## Available Routes
- `/` — Home (hero section, featured top story, and latest stories)
- `/articles` — All articles with keyword search, category filter, and date sorting
- `/articles/[id]` — Dynamic article detail page with related stories and bookmark toggle (`notFound()` on unknown IDs)
- `/bookmarks` — Saved reading list persisted in `localStorage`
- `/about` — About The Daily Chronicle and project overview
- `/contact` — Demo contact form with controlled inputs and client-side validation

## Contributions

| Member | Roll Number | Contribution |
|---|---|---|
| Etizaz Ali | 24i-2118 | Root layout & metadata (`layout.tsx`, `globals.css`), shared navigation & UI shell (`Header`, `Footer`, `Container`, `SectionHeading`, `CategoryBadge`), Home (`/`), About (`/about`) |
| M. Huzaifah Durrani | 24i-2107 | Mock dataset & types (`types/article.ts`, `data/articles.ts`, `lib/articles.ts`), cards & grid (`ArticleCard`, `ArticleGrid`), search/filter/sort (`SearchAndFilter`, `/articles`), article detail, loading skeleton & 404 (`/articles/[id]`, `loading.tsx`, `not-found.tsx`) |
| Abdul Moiz | 24i-2006 | Bookmarks state & persistence (`BookmarkProvider`, `BookmarkButton`, `BookmarkList`, `EmptyState`, `/bookmarks`), contact form validation (`ContactForm`, `/contact`), Vercel deployment & README updates |

## Repository
[https://github.com/ETKHAN/news-portal](https://github.com/ETKHAN/news-portal)

## Live Deployment
[https://news-g04.vercel.app](https://news-g04.vercel.app)

## Video Demonstration
(video attached in gcr)

## AI Tools Used
ChatGPT was used for guidance, debugging assistance and understanding Next.js concepts.
