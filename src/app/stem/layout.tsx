import type { Metadata } from "next";
import { stemUrl } from "@/lib/urls";

// Served at stem.phinetech.co.ke; see the host rules in next.config.ts.
export const metadata: Metadata = { metadataBase: new URL(stemUrl) };

export default function StemLayout({ children }: { children: React.ReactNode }) {
  // data-stem switches the third colour to green; see theme.css.
  return (
    <div data-stem="" className="contents">
      {children}
    </div>
  );
}
