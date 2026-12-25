import type { MetadataRoute } from "next";

import { resolveSiteUrlFromEnv } from "@/lib/env";
import { allowIndexing, readIndexingEnv } from "@/lib/seo";
import { listSolutions } from "@/lib/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing(readIndexingEnv())) {
    return [];
  }

  const siteUrl = resolveSiteUrlFromEnv();
  const paths = [
    "/",
    "/solucoes",
    ...listSolutions().map((solution) => solution.href),
    "/projetos",
    "/como-trabalhamos",
    "/sobre",
    "/contato",
    "/privacidade",
    "/cookies",
    "/termos",
  ];

  return paths.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
