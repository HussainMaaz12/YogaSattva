import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { AccordionList } from "@/components/ui/accordion-list";
import { FAQS } from "@/constants/faqs";

export function ProgramFAQs() {
  return (
    <Section id="faq" className="bg-bg-primary py-24 md:py-32">
      <Container size="md">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Questions
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            Frequently asked
          </Heading>
          <Text variant="muted" className="text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Everything you need to know before stepping onto the mat.
          </Text>
        </div>

        {/* Accordion */}
        <AccordionList items={FAQS} />
      </Container>
    </Section>
  );
}
