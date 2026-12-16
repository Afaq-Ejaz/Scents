/** 4500 -> "Rs 4,500". Prices are stored as whole rupees and only formatted on screen. */
export function formatPrice(pricePkr: number): string {
  return `Rs ${pricePkr.toLocaleString("en-US")}`;
}
