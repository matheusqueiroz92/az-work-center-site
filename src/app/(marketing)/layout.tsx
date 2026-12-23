import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";

export default function MarketingLayout({
  children,
  header,
}: Readonly<{
  children: ReactNode;
  header: ReactNode;
}>) {
  return (
    <>
      {header}
      {children}
      <SiteFooter />
    </>
  );
}
