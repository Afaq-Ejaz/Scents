import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return <ComingSoon title="All perfumes" />;
}
