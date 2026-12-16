import type { Metadata } from "next";
import { CountdownTimer } from "@/components/site/countdown-timer";
import { DropTeaser } from "@/components/site/drop-teaser";
import { NotifyMe } from "@/components/site/notify-me";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/reveal";
import { Badge } from "@/components/ui/field";
import { toCardProduct } from "@/lib/catalog";
import { getDropsContent } from "@/lib/content";
import { prisma } from "@/lib/db";
import { breadcrumbJsonLd, collectionPageJsonLd, JsonLd } from "@/lib/jsonld";
import { getSetting } from "@/lib/settings";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

const DESCRIPTION =
  "CRAZYWORK drops are limited runs of gym & lifestyle apparel. When a drop sells out, it stays sold out. Browse the live drop, upcoming drops and the archive.";

export const metadata: Metadata = {
  title: "Limited Drops",
  description: DESCRIPTION,
  ...pageMeta("/drops"),
};

const STATUS_BADGE: Record<string, { label: string; tone: "ember" | "sand" | "ink" }> =
  {
    upcoming: { label: "Upcoming", tone: "ember" },
    current: { label: "Live now", tone: "ember" },
    past: { label: "Past drop", tone: "sand" },
    soldout: { label: "Sold out", tone: "ink" },
  };

export default async function DropsPage() {
  const drops = await prisma.drop.findMany({
    include: {
      products: {
        where: { status: "active" },
        include: { variants: true, images: true, drop: true },
      },
    },
    orderBy: [{ status: "asc" }, { sortOrder: "asc" }],
  });
  const ordered = [
    ...drops.filter((d) => d.status === "current"),
    ...drops.filter((d) => d.status === "upcoming"),
    ...drops.filter((d) => d.status !== "current" && d.status !== "upcoming"),
  ];
  const content = await getDropsContent();
  const notifyEnabled = await getSetting("emailDropLaunch");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          collectionPageJsonLd({
            name: "Limited Drops",
            path: "/drops",
            description: DESCRIPTION,
            items: ordered.flatMap((d) =>
              d.products.map((p) => {
                const card = toCardProduct(p);
                return {
                  name: p.name,
                  path: `/product/${p.slug}`,
                  image: card.imageType === "image" ? card.image : null,
                };
              }),
            ),
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Drops", path: "/drops" },
          ]),
        ]}
      />
      <h1 className="headline text-6xl">{content.title}</h1>
      <p className="mt-2 max-w-md text-sm text-brown">{content.description}</p>

      {ordered.map((drop) => {
        const badge = STATUS_BADGE[drop.status];
        const archived = drop.status !== "current";
        return (
          <section key={drop.id} className="mt-14">
            <div className="flex flex-wrap items-center gap-3 border-b border-warmgrey pb-3">
              <h2 className="headline text-4xl">{drop.name}</h2>
              <Badge tone={badge.tone}>{badge.label}</Badge>
              {drop.countdownUntil &&
                drop.countdownUntil.getTime() > Date.now() && (
                  <CountdownTimer
                    until={drop.countdownUntil.toISOString()}
                    label="Starts in"
                  />
                )}
            </div>
            {drop.status === "upcoming" && notifyEnabled && (
              <div className="mt-4">
                <NotifyMe dropId={drop.id} dropName={drop.name} />
              </div>
            )}
            {drop.products.length === 0 ? (
              drop.status === "upcoming" ? (
                <DropTeaser />
              ) : (
                <p className="py-10 text-sm text-warmgrey">
                  Pieces from this drop are no longer listed.
                </p>
              )
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {drop.products.map((product, i) => {
                  const card = toCardProduct(product);
                  return (
                    <Reveal key={product.id} index={i % 6}>
                      <ProductCard
                        size="large"
                        product={
                          archived && drop.status === "soldout"
                            ? { ...card, soldOut: true }
                            : card
                        }
                      />
                    </Reveal>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
