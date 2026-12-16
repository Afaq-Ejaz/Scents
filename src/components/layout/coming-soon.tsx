import Link from "next/link";
import { Button } from "@/components/ui/button";

/** Stands in for pages we haven't built yet. */
export function ComingSoon({ title }: { title: string }) {
  return (
    <section className="mx-auto flex min-h-[60svh] max-w-6xl flex-col items-start justify-center px-5 py-20">
      <h1 className="text-4xl md:text-6xl">{title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">This page is coming soon.</p>
      <Button asChild className="mt-8">
        <Link href="/">Back to the homepage</Link>
      </Button>
    </section>
  );
}
