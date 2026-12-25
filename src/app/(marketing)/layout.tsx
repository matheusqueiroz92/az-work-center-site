import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsappButton } from "@/components/layout/whatsapp-button";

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
      <WhatsappButton />
    </>
  );
}
