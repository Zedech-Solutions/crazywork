"use client";

import { useEffect } from "react";
import { trackMeta } from "@/lib/meta-events";

export type PurchaseData = {
  orderNumber: string;
  value: number;
  contents: {
    id: string;
    quantity: number;
    item_price: number;
  }[];
};

type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void;
};

// Retries until the tracker's script is ready (up to 10s). The localStorage
// mark per order keeps a reload of this page from counting the sale twice.
function sendOnce(key: string, send: () => boolean) {
  let sent = false;

  const timer = window.setInterval(() => {
    if (sent) return;

    try {
      if (localStorage.getItem(key)) {
        sent = true;
        window.clearInterval(timer);
        return;
      }
    } catch {
      // Continue if browser storage is unavailable.
    }

    sent = send();

    if (sent) {
      try {
        localStorage.setItem(key, "1");
      } catch {
        // Storage failure must not break checkout.
      }
      window.clearInterval(timer);
    }
  }, 500);

  const stop = window.setTimeout(
    () => window.clearInterval(timer),
    10000,
  );

  return () => {
    window.clearInterval(timer);
    window.clearTimeout(stop);
  };
}

export default function PurchaseEvent({
  purchase,
}: {
  purchase: PurchaseData;
}) {
  useEffect(() => {
    const stopMeta = sendOnce(`meta-purchase:${purchase.orderNumber}`, () =>
      trackMeta(
        "Purchase",
        {
          value: purchase.value,
          currency: "MYR",
          content_type: "product",
          content_ids: [...new Set(
            purchase.contents.map((item) => item.id)
          )],
          contents: purchase.contents,
          num_items: purchase.contents.reduce(
            (sum, item) => sum + item.quantity,
            0,
          ),
        },
        `purchase-${purchase.orderNumber}`,
      ),
    );

    // gtag only exists in production (app/google-analytics.tsx).
    const stopGa4 = sendOnce(`ga4-purchase:${purchase.orderNumber}`, () => {
      const gtag = (window as GtagWindow).gtag;
      if (!gtag) return false;
      gtag("event", "purchase", {
        transaction_id: purchase.orderNumber,
        value: purchase.value,
        currency: "MYR",
        items: purchase.contents.map((item) => ({
          item_id: item.id,
          price: item.item_price,
          quantity: item.quantity,
        })),
      });
      return true;
    });

    return () => {
      stopMeta();
      stopGa4();
    };
  }, [purchase]);

  return null;
}
