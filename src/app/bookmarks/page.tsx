import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import BookmarkList from "@/components/BookmarkList";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Bookmarks",
  description: "Read the stories you saved on The Daily Chronicle."
};

export default async function BookmarksPage() {
  const { articles } = await getArticles({ limit: 50 });

  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow="Your reading list" title="Bookmarked articles" description="Stories you saved for later on this device." />
      <BookmarkList articles={articles} />
    </Container>
  );
}
