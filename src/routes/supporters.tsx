import { createFileRoute } from "@tanstack/react-router";
import { DonateBand, PageHero, Shell, meta } from "@/components/site";

export const Route = createFileRoute("/supporters")({
  head: () => meta("Our supporters", "The schools, businesses and clubs whose fundraising and donations power our work in The Gambia."),
  component: Supporters,
});

const partners = [
  { img: "/site-assets/3357a945d816880a.png", name: "ADM Computing", d: "Provides quality refurbished laptops to the schools we support. Leading IT support in the South-East and London for over 40 years.", url: "https://www.adm.co.uk/" },
  { img: "", name: "Thrift & Thrive – Medway", d: "Collects second-hand books, uniforms, art and learning materials, which we ship to The Gambia and distribute across our network of schools." },
  { img: "/site-assets/58dfeaf8a4568198.jpg", name: "Chatham Grammar – Equalities Group", d: "Worked tirelessly through 2023–24 on fundraising initiatives, with all proceeds going to N2BN." },
  { img: "/site-assets/c7af3815b28aacd1.png", name: "Herne Bay Harriers FC", d: "Donates used football boots." },
  { img: "/site-assets/c76e9c62fd90952c.png", name: "Brompton Academy", d: "Mini schools donate 25% of charitable funds raised, and the DT department raised money making and selling reindeers." },
  { img: "/site-assets/c566ca8f906fd1a8.jpg", name: "Wincheap Primary School, Canterbury", d: "Donates used football kits." },
];
const sponsors = [
  ["/site-assets/dd7c906078460b36.png", "Evolve"], ["/site-assets/39555dc45fdbc8a4.png", "EKS Office Equipment"],
  ["/site-assets/c653eb699e96e21b.jpg", "Dre's Kitchen"], ["/site-assets/0f92f1d99b70e4f8.png", "Saxonis"],
];

function Supporters() {
  return (
    <Shell>
      <PageHero eyebrow="Our partners" title={<>Kindness, <em className="font-medium text-sun">multiplied.</em></>} img="/img/new-classroom-gambia-school.webp" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-4xl font-bold md:text-5xl">Fundraising partners</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <article key={p.name} className="flex flex-col rounded-3xl bg-card p-8 shadow-soft">
              <div className="flex h-20 items-center">
                {p.img ? <img src={p.img} alt={p.name} className="max-h-20 w-auto object-contain" /> : <span className="font-display text-2xl font-bold text-primary">{p.name}</span>}
              </div>
              <h3 className="mt-6 text-xl font-bold">{p.name}</h3>
              <p className="mt-3 flex-1 text-muted-foreground">{p.d}</p>
              {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="mt-5 text-sm font-bold text-primary hover:underline">Visit website →</a>}
            </article>
          ))}
        </div>
      </section>
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-4xl font-bold md:text-5xl">Sponsors</h2>
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            {sponsors.map(([i, n]) => (
              <div key={n} className="flex h-36 items-center justify-center rounded-3xl bg-card p-6 shadow-soft">
                <img src={i} alt={n} className="max-h-20 w-auto object-contain" />
              </div>
            ))}
          </div>
          <p className="mt-12 text-lg text-muted-foreground">And a huge thank you to our volunteers, who give their time so freely.</p>
        </div>
      </section>
      <DonateBand />
    </Shell>
  );
}
