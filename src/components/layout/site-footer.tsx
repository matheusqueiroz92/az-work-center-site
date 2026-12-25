import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { LinkedinIcon } from "@/components/ui/linkedin-icon";
import { TextLink } from "@/components/ui/text-link";
import { company } from "@/content/company";
import { navigation, type NavItem } from "@/content/navigation";
import { isInternalHref } from "@/lib/links";

function SocialLinkIcon({ href }: { href: string }) {
  const className = "size-4 shrink-0";

  if (href.includes("instagram.com")) {
    return (
      <span aria-hidden="true" className="inline-flex">
        <InstagramIcon className={className} width={16} height={16} />
      </span>
    );
  }

  if (href.includes("linkedin.com")) {
    return (
      <span aria-hidden="true" className="inline-flex">
        <LinkedinIcon className={className} width={16} height={16} />
      </span>
    );
  }

  return null;
}

function FooterNavGroup({
  label,
  accessibleName,
  items,
}: {
  label: string;
  accessibleName: string;
  items: readonly NavItem[];
}) {
  return (
    <nav aria-label={accessibleName} className="min-w-0">
      <p className="text-small font-semibold">{label}</p>
      <ul className="mt-4 space-y-1">
        {items.map((item) => (
          <li key={item.href}>
            <TextLink
              href={item.href}
              openInNewTab={!isInternalHref(item.href)}
              className="min-h-touch inline-flex max-w-full min-w-0 items-center gap-1.5 sm:gap-2"
            >
              <SocialLinkIcon href={item.href} />
              {item.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-surface="dark"
      className="bg-background text-foreground border-border border-t"
    >
      <Container className="py-16 md:py-20">
        <div
          data-footer-top
          className="grid items-start gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-10"
        >
          <div data-footer-brand className="max-w-text min-w-0">
            <Link
              href="/"
              aria-label={company.name}
              className="focus-visible:ring-ring inline-flex min-h-11 max-w-full rounded-sm focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              <Image
                src="/media/brand/logo-az-work-center-vermelho-branco-horizontal.png"
                alt=""
                width={1988}
                height={616}
                sizes="(max-width: 1023px) 224px, 288px"
                className="h-auto w-64 max-w-full md:w-56 lg:w-72"
              />
            </Link>
            <p className="text-muted-foreground mt-3 text-xl">
              {company.descriptor}
            </p>
          </div>

          <div
            data-footer-navigation
            className="grid w-full grid-cols-3 items-start gap-x-4 sm:gap-x-6 md:w-max md:max-w-full md:grid-cols-[max-content_max-content_max-content] md:justify-items-start md:gap-x-10 md:justify-self-end lg:gap-x-16"
          >
            <FooterNavGroup
              label="Empresa"
              accessibleName="Navegação da empresa"
              items={navigation.footer.company}
            />
            <FooterNavGroup
              label="Atuação"
              accessibleName="Áreas de atuação"
              items={navigation.footer.work}
            />
            <FooterNavGroup
              label="Redes"
              accessibleName="Navegação das redes sociais"
              items={navigation.footer.social}
            />
          </div>
        </div>

        <div
          data-footer-bottom
          className="border-border mt-16 flex flex-col gap-6 border-t pt-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <p className="text-muted-foreground text-small min-w-0">
            © {year} {company.name}. Todos os direitos reservados. · CNPJ:{" "}
            {company.cnpj}
          </p>
          {navigation.footer.legal.length > 0 ? (
            <nav
              aria-label="Políticas e termos"
              className="min-w-0 md:self-end lg:self-auto"
            >
              <ul className="flex flex-col gap-1 md:flex-row md:flex-wrap md:justify-end md:gap-x-6 md:gap-y-1">
                {navigation.footer.legal.map((item) => (
                  <li key={item.href}>
                    <TextLink
                      href={item.href}
                      className="text-small min-h-touch inline-flex items-center"
                    >
                      {item.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
