import { ServiceOffer } from "@/components/home/service-offer";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ServiceStoryDiagram } from "@/components/motion/service-story-diagrams";
import { ServiceStoryLoader } from "@/components/motion/service-story-loader";
import { homeServices } from "@/content/home";
import { servicePreviews } from "@/content/services";

export function ServicesSection() {
  return (
    <Section
      id="solucoes"
      surface="dark"
      spacing="default"
      aria-labelledby="solucoes-titulo"
    >
      <Container>
        <SectionHeading
          id="solucoes-titulo"
          as="h2"
          size="h2"
          maxWidth="none"
          eyebrow={homeServices.eyebrow}
          title={homeServices.title}
          description={homeServices.description}
          layout="split"
        />
        <div className="@container mt-10 lg:mt-14">
          <div className="grid items-start gap-10 @min-[58rem]:grid-cols-12 @min-[58rem]:gap-12">
            <div
              className="min-w-0 @min-[58rem]:col-span-5"
              data-service-story-list=""
            >
              {servicePreviews.map((service, index) => (
                <ServiceOffer
                  key={service.slug}
                  service={service}
                  index={index}
                />
              ))}
            </div>
            <div
              className="border-border relative hidden min-w-0 overflow-hidden border @min-[58rem]:sticky @min-[58rem]:top-[calc(var(--header-height)+2rem)] @min-[58rem]:col-span-7 @min-[58rem]:block [@media(max-height:40rem)]:static"
              aria-hidden="true"
              data-service-story-frame=""
            >
              <div data-service-story-fallback="">
                <ServiceStoryDiagram slug="sistemas-sob-medida" />
              </div>
              <ServiceStoryLoader />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
