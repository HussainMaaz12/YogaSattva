import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { AccordionList } from "@/components/ui/accordion-list";
import { MEMBERSHIP_FAQS } from "@/constants/memberships";

export function MembershipFAQ() {
  return (
    <Section className="bg-bg-primary py-24 md:py-32">
      <Container size="md">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Details
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            Common Questions
          </Heading>
        </div>

        {/* Accordion */}
        <AccordionList items={MEMBERSHIP_FAQS} />
      </Container>
    </Section>
  );
}
