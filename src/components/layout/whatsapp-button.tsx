"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { WhatsappIcon } from "@/components/ui/whatsapp-icon";
import { whatsappButton } from "@/content/contact";

import "@/styles/whatsapp-button.css";

/** Sai da tela enquanto um formulário está visível, para não cobrir campos. */
export function WhatsappButton() {
  const pathname = usePathname();
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          visible.add(entry.target);
        } else {
          visible.delete(entry.target);
        }
      }

      setFormVisible(visible.size > 0);
    });

    for (const form of document.querySelectorAll("main form")) {
      observer.observe(form);
    }

    return () => {
      observer.disconnect();
      setFormVisible(false);
    };
  }, [pathname]);

  return (
    <a
      data-whatsapp-button=""
      data-hidden={formVisible || undefined}
      href={whatsappButton.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsappButton.accessibleLabel}
    >
      <WhatsappIcon width={28} height={28} />
      <span data-whatsapp-label="" aria-hidden="true">
        {whatsappButton.label}
      </span>
    </a>
  );
}
