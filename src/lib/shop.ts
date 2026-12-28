import { z } from "zod";

export const STORE_URL = "https://nhyfbb-c1.myshopify.com";

export type ShopProduct = {
  title: string;
  url: string;
  image: string | null;
  price: number;
  priceVaries: boolean;
  available: boolean;
};

// The parts of Shopify's public /products.json that the shop page shows.
const catalogue = z.object({
  products: z.array(z.object({
    title: z.string(),
    handle: z.string().regex(/^[a-z0-9-]+$/),
    variants: z.array(z.object({ price: z.coerce.number(), available: z.boolean() })).min(1),
    images: z.array(z.object({ src: z.url({ protocol: /^https$/ }) })),
  })),
});

export function toShopProducts(data: unknown): ShopProduct[] {
  return catalogue.parse(data).products
    .map((p) => {
      // Price what can be bought; fall back to every size when nothing can.
      const buyable = p.variants.filter((v) => v.available);
      const prices = (buyable.length ? buyable : p.variants).map((v) => v.price);
      return {
        title: p.title,
        url: `${STORE_URL}/products/${p.handle}`,
        image: p.images[0]?.src ?? null,
        price: Math.min(...prices),
        priceVaries: Math.max(...prices) > Math.min(...prices),
        available: buyable.length > 0,
      };
    })
    .sort((a, b) => Number(b.available) - Number(a.available));
}
