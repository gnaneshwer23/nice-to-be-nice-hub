import { createServerFn } from "@tanstack/react-start";
import { STORE_URL, toShopProducts, type ShopProduct } from "./shop";

let cache: { at: number; products: ShopProduct[] } | undefined;

// Returns null when the store can't be read, so the page can link to it instead.
export const getShopProducts = createServerFn({ method: "GET" }).handler(async (): Promise<ShopProduct[] | null> => {
  if (cache && Date.now() - cache.at < 5 * 60_000) return cache.products;
  try {
    const response = await fetch(`${STORE_URL}/products.json?limit=60`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(6000) });
    if (!response.ok) throw new Error(`Store returned ${response.status}`);
    cache = { at: Date.now(), products: toShopProducts(await response.json()) };
  } catch (error) {
    console.error("Shop products could not be loaded", error);
  }
  return cache?.products ?? null;
});
