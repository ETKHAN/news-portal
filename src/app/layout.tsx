import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookmarkProvider } from "@/components/BookmarkProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "The Daily Chronicle",
    template: "%s | The Daily Chronicle"
  },
  description: "Read the latest stories across world news, Pakistan, technology, business, science, sports and culture."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <BookmarkProvider>
          <Header />
          <main className="min-h-[65vh]">{children}</main>
          <Footer />
        </BookmarkProvider>
      </body>
    </html>
  );
}