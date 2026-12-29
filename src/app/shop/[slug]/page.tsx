import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopItemView } from "@/components/shop-item-view";
import { getShopItem, shopItems } from "@/lib/shop";
import { site } from "@/lib/site";

// Next 15+ passes route params as a Promise — they must be awaited.
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return shopItems.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getShopItem(slug);
  if (!item) return { title: "Not found" };
  return {
    title: item.name,
    description: item.summary,
    openGraph: { title: `${item.name} · ${site.name}`, description: item.summary },
  };
}

export default async function ShopItemPage({ params }: Props) {
  const { slug } = await params;
  const item = getShopItem(slug);
  if (!item) notFound();
  return <ShopItemView item={item} />;
}
