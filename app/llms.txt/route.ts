import { activeCategories } from "@/lib/catalog";
import { CATEGORIES, categoryDescription, categoryFor } from "@/lib/categories";
import { SITE_URL } from "@/lib/seo";

// llms.txt (llmstxt.org): a plain-text map of the store for AI assistants and
// answer engines. Every line reuses wording already published on the site.
export const revalidate = 3600;

export async function GET() {
  // Only categories with listed products, like the sitemap (an empty one 404s).
  const live = new Set((await activeCategories()).map((v) => categoryFor(v)?.slug));
  const link = (name: string, path: string, about: string) =>
    `- [${name}](${SITE_URL}${path}): ${about}`;
  const body = `# CRAZYWORK

> CRAZYWORK is Malaysian gym & lifestyle apparel, released in limited drops: tank tops, muscle tees, boxy tees, oversized tees, baggy pants, shorts and socks.

CRAZYWORK started in a Malaysian gym with a simple idea: wear what you train for. Aesthetic designs, premium fabric and small runs. Drops, not seasons. When a drop sells out, it stays sold out.

## Shop

${[
  link("Shop all", "/shop", "every piece currently listed."),
  link("Limited drops", "/drops", "the live drop, upcoming drops and the archive."),
  ...CATEGORIES.filter((c) => live.has(c.slug)).map((c) => link(c.heading, `/shop/${c.slug}`, categoryDescription(c))),
].join("\n")}

## Help

${[
  link("Shipping & returns", "/shipping-returns", "how CRAZYWORK ships across West and East Malaysia, when shipping is free, and how to get a free size exchange within 3 days for unworn items."),
  link("FAQ", "/faq", "delivery times and shipping costs in Malaysia, how the fit runs, drop restocks and payment methods."),
].join("\n")}

## Brand

${[
  link("Our story", "/our-story", "where CRAZYWORK started."),
  link("Mindset", "/mindset", "fitness tips, motivation and transformation stories."),
  link("Collabs", "/collab", "limited runs made with the gyms, athletes and creators who put in the work."),
  link("Community", "/community", "no paid models, just the people doing the work in CRAZYWORK."),
].join("\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
