import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Shell, meta } from "@/components/site";
import { STORE_URL } from "@/lib/shop";
import { getShopProducts } from "@/lib/shop.functions";

export const Route = createFileRoute("/shop")({
  head: () => meta("Shop", "Nice to be Nice T-shirts, mugs and more."),
  loader: () => getShopProducts(),
  component: Shop,
});

const pounds = (value: number) => `£${value.toFixed(2)}`;
const button = "inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-bold transition-colors";

function Shop() {
  const products = Route.useLoaderData();
  return (
    <Shell>
      <PageHero title={<>The Nice to be Nice <em className="font-medium text-sun">shop.</em></>} img="/img/kids_with_supplies.jpg" />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Orders, payment and delivery are handled by our Shopify store, which opens in a new tab.
        </p>
        {products?.length ? (
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.url} className="flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft">
                {p.image && <img src={`${p.image}${p.image.includes("?") ? "&" : "?"}width=600`} alt="" loading="lazy" className="aspect-square w-full bg-muted object-cover" />}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-sans text-base font-bold tracking-normal">{p.title}</h2>
                  <p className="mt-2 flex-1 font-display text-2xl font-bold">{p.priceVaries ? "From " : ""}{pounds(p.price)}</p>
                  {p.available ? (
                    <a href={p.url} target="_blank" rel="noreferrer" className={`${button} mt-5 bg-primary text-primary-foreground hover:bg-ink`}>
                      Buy<span className="sr-only"> {p.title}</span>
                    </a>
                  ) : (
                    <p className={`${button} mt-5 border border-border text-muted-foreground`}>Currently unavailable</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8">{products ? "There is nothing in the shop just now." : "We couldn't load the products here."}</p>
        )}
        <a href={STORE_URL} target="_blank" rel="noreferrer" className={`${button} mt-12 border border-foreground/40 hover:bg-foreground/10`}>
          Visit the store →
        </a>
      </section>
    </Shell>
  );
}
