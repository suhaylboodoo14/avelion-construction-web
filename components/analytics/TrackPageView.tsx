"use client";

/**
 * Zero-render client component for firing GA4 page-view events from
 * Server Component pages (category pages, product pages).
 *
 * Renders null — purely a side-effect hook.
 */

import { useEffect } from "react";
import { trackCategoryView, trackProductView } from "@/lib/analytics";

interface CategoryProps {
  event: "category";
  categorySlug: string;
}

interface ProductProps {
  event: "product";
  categorySlug: string;
  productSlug: string;
}

type TrackPageViewProps = CategoryProps | ProductProps;

export default function TrackPageView(props: TrackPageViewProps) {
  useEffect(() => {
    if (props.event === "category") {
      trackCategoryView(props.categorySlug);
    } else {
      trackProductView(props.productSlug, props.categorySlug);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
