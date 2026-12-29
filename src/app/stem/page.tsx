import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Bento, Cell } from "@/components/bento";
import { ShopActions } from "@/components/shop-actions";
import { ShopCard } from "@/components/shop-card";
import { formatPrice, getShopItem } from "@/lib/shop";
import { imagery } from "@/lib/site";
import { mainUrl } from "@/lib/urls";
import {
  climateItems,
  colonyNeeds,
  communityNeeds,
  partGroups,
  stemKits,
  stemParts,
  stemPhotos,
  wealthItems,
} from "@/lib/stem";

const description =
  "Buy STEM kits from PhineTech: smart farm, home, road and factory models, robots and sensors for schools and clubs, with projects in smart communities, farm weather and climate, and space.";

export const metadata: Metadata = {
  title: "STEM kits for smart communities",
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "STEM kits for smart communities · PhineTech", description, url: "/" },
};

const pad = (n: number) => String(n).padStart(2, "0");

const sections = [
  { id: "kits", label: "Kits and robots" },
  { id: "communities", label: "Smart communities" },
  { id: "climate", label: "Weather and climate" },
  { id: "space", label: "Space" },
  { id: "water-drones", label: "Water drones" },
  { id: "parts", label: "Sensors and parts" },
];

const textLink =
  "rounded-[3px] font-medium text-foreground underline underline-offset-4";

export default function StemPage() {
  return (
    <>
      <PageHeader
        eyebrow="STEM"
        title="STEM kits for building smart communities"
        lead="Kits, robots and sensors for schools, clubs and training centres. Learners build the systems a smart community runs on, from farms and homes to roads and workshops."
        photo={imagery.skyline}
      >
        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="hud-chip transition-colors hover:bg-surface-hover"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-3 px-3 pt-3 pb-16 sm:px-5 lg:space-y-3.5 lg:pt-3.5">
        {/* ================================ kits =============================== */}
        <section id="kits" aria-labelledby="kits-title" className="scroll-mt-24">
          <Bento>
            <Cell
              variant="paper"
              className="min-h-[150px] lg:col-span-12"
              hud={{ tl: <>Shop</>, tr: <>{pad(stemKits.length)} kits</> }}
            >
              <h2
                id="kits-title"
                className="mt-auto pt-6 text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Kits and robots
              </h2>
            </Cell>

            {stemKits.map((item) => (
              <ShopCard
                key={item.slug}
                item={item}
                className="sm:col-span-6 lg:col-span-4"
              />
            ))}

            <Cell
              id="water-drones"
              photo={imagery.frontiers.marine}
              className="min-h-[300px] scroll-mt-24 sm:col-span-6 lg:col-span-4"
              hud={{ tl: <>Water</>, tr: <span className="hud-chip">Coming soon</span> }}
            >
              <div className="mt-auto pt-6">
                <h3 className="text-xl font-semibold tracking-tight">
                  Water drones
                </h3>
                <p className="mt-2 text-sm leading-relaxed">
                  For studying lakes, rivers and the sea. Models and details
                  will be added here. Tell us what you want to study and we
                  will contact you when they are ready.
                </p>
                <p className="mt-4 text-sm">
                  <Link href={`${mainUrl}/contact`} className={textLink}>
                    Register your interest
                  </Link>
                </p>
              </div>
            </Cell>
          </Bento>
        </section>

        {/* ========================= smart communities ========================= */}
        <section
          id="communities"
          aria-labelledby="communities-title"
          className="scroll-mt-24"
        >
          <Bento>
            <Cell
              photo={imagery.domains["community-finance"]}
              className="min-h-[420px] lg:col-span-5"
              hud={{ tl: <>Our aim</>, tr: <span className="signal" /> }}
            >
              <div className="mt-auto pt-6">
                <h2
                  id="communities-title"
                  className="text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl"
                >
                  Learners who can build smart communities
                </h2>
                <p className="mt-4 leading-relaxed text-pretty">
                  A smart community uses technology to grow food, save water,
                  keep people safe and create work. Each group takes one part
                  of its own community, builds a model and shows how it could
                  work better.
                </p>
              </div>
            </Cell>
            <NeedsCell title="Parts of a smart community" needs={communityNeeds} />
          </Bento>
        </section>

        {/* ================= satellites, weather and wealth ================= */}
        <section id="climate" aria-labelledby="climate-title" className="scroll-mt-24">
          <Bento>
            <Cell
              photo={imagery.earth}
              className="min-h-[380px] lg:col-span-7"
              hud={{ tl: <>Weather and climate</>, tr: <span className="signal" /> }}
            >
              <div className="mt-auto pt-6">
                <h2
                  id="climate-title"
                  className="max-w-xl text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl"
                >
                  Satellites help farmers read the weather
                </h2>
                <p className="mt-4 max-w-xl leading-relaxed text-pretty">
                  Satellites watch clouds, rain and land from space. Farmers
                  use that information to decide when to plant, water and
                  harvest. Learners measure heat, humidity, light and rain on
                  the ground, then compare their readings with a satellite
                  forecast.
                </p>
                <ItemLinks slugs={climateItems} />
              </div>
            </Cell>
            <Cell
              variant="muted"
              className="min-h-[380px] lg:col-span-5"
              hud={{ tl: <>Study theme</> }}
            >
              <div className="mt-auto pt-8">
                <h2 className="text-3xl font-bold tracking-tight">Wealth creation</h2>
                <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">
                  Turn a skill into useful work. Learners look at what a farm,
                  workshop or small factory costs, what it produces and who
                  would buy it.
                </p>
                <ItemLinks slugs={wealthItems} />
              </div>
            </Cell>
          </Bento>
        </section>

        {/* =============================== space =============================== */}
        <section id="space" aria-labelledby="space-title" className="scroll-mt-24">
          <Bento>
            <Cell
              photo={imagery.rocket}
              className="min-h-[300px] lg:col-span-5"
              hud={{ tl: <>Going further</> }}
            >
              <div className="mt-auto pt-6">
                <h2
                  id="space-title"
                  className="text-3xl leading-[1.05] font-bold tracking-tight text-balance"
                >
                  Space exploration and building a colony
                </h2>
                <p className="mt-4 leading-relaxed text-pretty">
                  The skills that build a smart community on Earth also apply
                  on the Moon or Mars. What would the first people there need?
                </p>
              </div>
            </Cell>
            <NeedsCell title="What a colony needs" needs={colonyNeeds} />
          </Bento>
        </section>

        {/* =============================== parts =============================== */}
        <section id="parts" aria-labelledby="parts-title" className="scroll-mt-24">
          <Bento>
            <Cell
              variant="paper"
              className="min-h-[150px] lg:col-span-12"
              hud={{ tl: <>Shop</>, tr: <>{pad(stemParts.length)} parts</> }}
            >
              <h2
                id="parts-title"
                className="mt-auto pt-6 text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Sensors, boards and parts
              </h2>
              <p className="mt-2 text-muted-foreground">
                Sold singly, for spares and for learners&apos; own projects.
                Prices are for one item.
              </p>
            </Cell>

            {partGroups.map((group) => (
              <Cell key={group} className="min-h-0 lg:col-span-12">
                <h3 className="text-xl font-semibold tracking-tight">{group}</h3>
                <ul className="mt-3 grid gap-x-10 lg:grid-cols-2">
                  {stemParts
                    .filter((p) => p.category === group)
                    .map((p) => (
                      <li
                        key={p.slug}
                        className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line py-3.5 sm:flex-nowrap"
                      >
                        <span className="relative size-16 shrink-0 overflow-hidden rounded-[3px] bg-white">
                          <Image
                            src={stemPhotos[p.slug].src}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-contain p-1"
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-semibold">
                            <Link
                              href={`/${p.slug}`}
                              className="rounded-[3px] hover:underline"
                            >
                              {p.name}
                            </Link>
                          </h4>
                          <p className="mt-0.5 text-sm text-muted-foreground">
                            {p.summary}
                          </p>
                          <p className="font-display mt-1 text-sm font-semibold text-tertiary">
                            {formatPrice(p)}
                          </p>
                        </div>
                        <div className="w-full pl-20 sm:w-auto sm:pl-0">
                          <ShopActions slug={p.slug} size="compact" />
                        </div>
                      </li>
                    ))}
                </ul>
              </Cell>
            ))}
          </Bento>
        </section>

        {/* ============================ how to order =========================== */}
        <Bento as="section">
          <Cell variant="muted" className="min-h-[220px] lg:col-span-6" hud={{ tl: <>Ordering</> }}>
            <div className="mt-auto pt-6">
              <h2 className="text-2xl font-bold tracking-tight">
                How to order
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Add what you need to the cart and send it to us. We confirm the
                contents, stock, final price and delivery in a written quote.
                Nothing is charged on this site.
              </p>
              <p className="mt-5">
                <Link href="/cart" className={textLink}>
                  View your cart
                </Link>
              </p>
            </div>
          </Cell>
          <Cell className="min-h-[220px] lg:col-span-6" hud={{ tl: <>Training</> }}>
            <div className="mt-auto pt-6">
              <h2 className="text-2xl font-bold tracking-tight">
                Teachers come first
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                We can train your teachers before the kits reach the classroom,
                and help you choose the right kits for your learners&apos; ages
                and class size.
              </p>
              <p className="mt-5">
                <Link href={`${mainUrl}/contact`} className={textLink}>
                  Ask about training
                </Link>
              </p>
            </div>
          </Cell>
        </Bento>
      </div>
    </>
  );
}

function NeedsCell({ title, needs }: { title: string; needs: typeof colonyNeeds }) {
  return (
    <Cell
      className="min-h-0 lg:col-span-7"
      hud={{ tl: <>{title}</>, tr: <>Try it with</> }}
    >
      <ul className="mt-5 divide-y divide-[var(--border)]">
        {needs.map((n) => (
          <li key={n.need} className="flex items-center justify-between gap-6 py-3.5">
            <div>
              <h3 className="font-semibold tracking-tight text-tertiary">{n.need}</h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{n.question}</p>
            </div>
            <Link
              href={`/${n.slug}`}
              className={`${textLink} max-w-[45%] text-right text-sm`}
            >
              {getShopItem(n.slug)?.name}
            </Link>
          </li>
        ))}
      </ul>
    </Cell>
  );
}

function ItemLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {slugs.map((slug) => (
        <li key={slug}>
          <Link href={`/${slug}`} className={`${textLink} decoration-tertiary`}>
            {getShopItem(slug)?.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
