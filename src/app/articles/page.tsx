import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import SearchAndFilter from "@/components/SearchAndFilter";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "All Articles",
  description: "Search, filter and browse all articles published by The Daily Chronicle."
};

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow="The newsroom" title="All articles" description="Find a story by keyword, browse a category or change the publication order." />
      <SearchAndFilter articles={articles} />
    </Container>
  );
}
