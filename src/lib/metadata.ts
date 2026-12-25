import type { Metadata } from "next";

import { company } from "@/content/company";
import { resolveSiteUrlFromEnv } from "@/lib/env";
import { getRobotsDirective, readIndexingEnv } from "@/lib/seo";

export const siteDescription =
  "Sistemas sob medida, automações com IA e estruturas digitais para empresas de Vitória da Conquista e região.";

export const homeTitle = `${company.name} | ${company.descriptor}`;

const shareImage = {
  url: "/media/brand/compartilhar.jpg",
  width: 1200,
  height: 630,
  alt: "AZ Work Center. Tecnologia que elimina gargalos e acelera empresas.",
};

function createShareMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: company.name,
      title,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image" },
  };
}

export function createRootMetadata(): Metadata {
  return {
    metadataBase: resolveSiteUrlFromEnv(),
    title: {
      default: company.name,
      template: `%s | ${company.name}`,
    },
    description: siteDescription,
    robots: getRobotsDirective(readIndexingEnv()),
  };
}

export function createHomeMetadata(): Metadata {
  return {
    title: {
      absolute: homeTitle,
    },
    description: siteDescription,
    ...createShareMetadata(homeTitle, siteDescription, "/"),
  };
}

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    ...createShareMetadata(`${title} | ${company.name}`, description, path),
  };
}

export function createUnpublishedMetadata(
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    robots: { index: false, follow: false },
  };
}
