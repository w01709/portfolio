import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Sobre", href: "/#sobre" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          {/* <Image
            src="/public/vercel.svg"
            alt="Logo"
            width={32}
            height={32}
            className="rounded-md"
          /> */}
          <span className="font-display text-lg font-semibold tracking-tight">
            Pedro Ladeira
          </span>
        </Link>

        <nav className="flex items-center gap-6 font-mono text-sm text-muted">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}