import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/#mood", label: "Moods", hideOnPhone: true },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
        <Logo className="w-24 md:w-32" />
        <nav aria-label="Main" className="-mr-3 flex items-center md:gap-2">
          {links.map(({ href, label, hideOnPhone }) => (
            <Button
              key={href}
              asChild
              variant="ghost"
              className={cn("px-3 md:px-4", hideOnPhone && "max-md:hidden")}
            >
              <Link href={href}>{label}</Link>
            </Button>
          ))}
          <Button asChild variant="ghost" size="icon">
            <Link href="/cart" aria-label="Cart">
              <ShoppingBag />
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
