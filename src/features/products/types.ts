export type Mood = "confident" | "romantic" | "fresh" | "cozy" | "mysterious";

export type NoteFamily =
  "citrus" | "fresh" | "floral" | "green" | "woody" | "oud" | "spicy" | "sweet" | "musk";

export type BottleShape = "square" | "tall" | "round";

export interface Product {
  id: string;
  slug: string;
  name: string;
  gender: "men" | "women" | "unisex";
  sizeMl: number;
  /** Whole rupees, e.g. 4500 */
  pricePkr: number;
  discountPercent: 0 | 5 | 10 | 15 | 20 | 25;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  topFamily: NoteFamily;
  heartFamily: NoteFamily;
  baseFamily: NoteFamily;
  moods: Mood[];
  description: string;
  isFeatured: boolean;
  /** Draws a bottle in place of a photo. Goes away once real photos exist. */
  placeholder: { shape: BottleShape; light: string; deep: string };
}

/** What we send to the browser. The discount stays out, so the game can't be spoiled. */
export type PublicProduct = Omit<Product, "discountPercent">;
