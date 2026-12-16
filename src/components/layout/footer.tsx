import Link from "next/link";
import { Logo } from "./logo";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo className="w-32" />
          <p className="mt-4 text-sm text-muted-foreground">
            Perfume for every mood, in Pakistan.
          </p>
        </div>
        <nav aria-label="Footer" className="-ml-3 flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-3 py-3 underline-offset-4 hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
