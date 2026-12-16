import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return <ComingSoon title="Your cart" />;
}
