import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import logo from "./logo-light.png";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
    >
      <Image
        src={logo}
        alt="Scents home"
        sizes="200px"
        loading="eager"
        className={cn("h-auto", className)}
      />
    </Link>
  );
}
