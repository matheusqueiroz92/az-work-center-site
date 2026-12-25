import type { NextConfig } from "next";

import { legacyRedirects } from "./src/lib/legacy-redirects";
import { allowIndexing, readIndexingEnv } from "./src/lib/seo";

const indexingAllowed = allowIndexing(readIndexingEnv());

const nextConfig: NextConfig = {
  agentRules: false,
  async redirects() {
    return legacyRedirects;
  },
  async headers() {
    if (indexingAllowed) {
      return [];
    }

    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
