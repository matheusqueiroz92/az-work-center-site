import { existsSync } from "node:fs";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import sitemap from "@/app/sitemap";

describe("sitemap", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("fica vazio enquanto a indexação não for liberada", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("ALLOW_INDEXING", "true");

    expect(sitemap()).toEqual([]);
  });

  it("lista todas as páginas públicas em produção", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("ALLOW_INDEXING", "true");
    vi.stubEnv("SITE_URL", "https://example.com");

    const paths = sitemap().map((entry) => new URL(entry.url).pathname);

    expect(paths).toHaveLength(13);
    expect(new Set(paths).size).toBe(13);

    for (const pathname of paths.filter(
      (item) => !item.startsWith("/solucoes/"),
    )) {
      expect(
        existsSync(
          path.join("src/app/(marketing)", pathname.slice(1), "page.tsx"),
        ),
      ).toBe(true);
    }
  });
});
