import Link from "next/link";
import Container from "@/components/Container";

export default function Header() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/articles", label: "Articles" },
    { href: "/bookmarks", label: "Bookmarks" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" }
  ];

  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-slate-950">
          The Daily <span className="text-amber-700">Chronicle.</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-amber-700">
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}