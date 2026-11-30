import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { activeCategories } from "@/lib/catalog";
import { categoryFor } from "@/lib/categories";
import { getMindsetContent, mindsetArticleSlug } from "@/lib/content";
import { SITE_URL as base } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts, mindset, categories] = await Promise.all([
    prisma.product.findMany({
      where: { status: "active" },
      select: { slug: true, updatedAt: true },
    }),
    prisma.contentPost.findMany({
      where: { published: true, type: "collab" },
      select: { slug: true, updatedAt: true },
    }),
    getMindsetContent(),
    activeCategories(),
  ]);
  const categorySlugs = new Set(
    categories.flatMap((c) => categoryFor(c)?.slug ?? []),
  );

  const staticPages = [
    "",
    "/shop",
    "/drops",
    "/collab",
    "/community",
    "/faq",
    "/shipping-returns",
    "/privacy",
    "/our-story",
    "/mindset",
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  return [
    ...staticPages,
    ...[...categorySlugs].map((slug) => ({
      url: `${base}/shop/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: `${base}/product/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...posts.map((p) => ({
      url: `${base}/collab/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...(mindset.articles ?? []).map((a) => ({
      url: `${base}/mindset/${mindsetArticleSlug(a)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
