/**
 * The two public addresses this app answers on.
 *
 * One Next.js app serves both: next.config.ts maps the STEM host onto the
 * routes in src/app/stem. The variables exist for local testing, e.g.
 * NEXT_PUBLIC_STEM_URL=http://stem.localhost:3230
 */
export const mainUrl =
  process.env.NEXT_PUBLIC_MAIN_URL ?? "https://phinetech.co.ke";
export const stemUrl =
  process.env.NEXT_PUBLIC_STEM_URL ?? "https://stem.phinetech.co.ke";
