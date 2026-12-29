import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopItemView } from "@/components/shop-item-view";
import { getShopItem } from "@/lib/shop";
import { isStem, stemItems } from "@/lib/stem";
import { site } from "@/lib/site";

// Next 15+ passes route params as a Promise — they must be awaited.
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stemItems.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = isStem(slug) ? getShopItem(slug) : undefined;
  if (!item) return { title: "Not found" };
  return {
    title: item.name,
    description: item.summary,
    alternates: { canonical: `/${slug}` },
    openGraph: { title: `${item.name} · ${site.name}`, description: item.summary },
  };
}

export default async function StemItemPage({ params }: Props) {
  const { slug } = await params;
  const item = isStem(slug) ? getShopItem(slug) : undefined;
  if (!item) notFound();
  return <ShopItemView item={item} />;
}
