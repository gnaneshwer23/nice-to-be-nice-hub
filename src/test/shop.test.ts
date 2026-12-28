import { describe, expect, it } from "vitest";
import { toShopProducts } from "@/lib/shop";

const image = { src: "https://cdn.shopify.com/mug.jpg" };

describe("shop products", () => {
  it("lists what can be bought first and prices only the sizes in stock", () => {
    const products = toShopProducts({ products: [
      { title: "Mug", handle: "mug", images: [image], variants: [{ price: "9.99", available: false }, { price: "12.26", available: false }] },
      { title: "Shirt", handle: "shirt", images: [], variants: [{ price: "20.00", available: false }, { price: "26.99", available: true }] },
    ] });
    expect(products.map((p) => [p.title, p.available, p.price, p.priceVaries])).toEqual([["Shirt", true, 26.99, false], ["Mug", false, 9.99, true]]);
    expect(products[0]).toMatchObject({ url: "https://nhyfbb-c1.myshopify.com/products/shirt", image: null });
  });

  it("rejects a response that isn't a product list", () => {
    expect(() => toShopProducts({ errors: "Not Found" })).toThrow();
  });
});
