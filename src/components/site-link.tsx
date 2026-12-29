"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import type { ComponentProps } from "react";
import { BrandMark } from "@/components/brand-mark";
import { mainUrl } from "@/lib/urls";

/**
 * True on the STEM pages. Reads the route tree rather than the address, which
 * differs between server and browser because the STEM host is rewritten.
 * Only valid in components rendered directly by the root layout.
 */
export function useOnStem() {
  return useSelectedLayoutSegment() === "stem";
}

/** The logo, in the STEM colours on the STEM pages. */
export function SiteBrand({ height }: { height: number }) {
  return <BrandMark height={height} stem={useOnStem()} />;
}

/** A link to a main-site page that also works from the STEM host. */
export function SiteLink({
  href,
  ...rest
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const onStem = useOnStem();
  return (
    <Link href={onStem && href.startsWith("/") ? mainUrl + href : href} {...rest} />
  );
}
