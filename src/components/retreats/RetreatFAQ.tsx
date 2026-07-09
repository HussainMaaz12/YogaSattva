import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { AccordionList } from "@/components/ui/accordion-list";

const RETREAT_FAQS = [
  {
    id: "level",
    question: "Do I need to be an advanced practitioner to attend?",
    answer: "No. While our retreats are immersive, all practices offer modifications. We ask only that you have a consistent practice of at least 6 months before attending to ensure you have a safe foundation.",
  },
  {
    id: "solo",
    question: "Can I come alone?",
    answer: "Absolutely. Over 60% of our guests travel solo. Retreats are a beautiful place to connect with like-minded people, and our schedule balances communal connection with private time.",
  },
  {
    id: "diet",
    question: "Can you accommodate dietary restrictions?",
    answer: "Yes. Our private chefs can accommodate vegan, gluten-free, dairy-free, and most allergy-specific diets. You will be asked to provide this information during the booking process.",
  },
];

export function RetreatFAQ() {
  return (
    <Section className="bg-bg-primary pb-24 md:pb-32">
      <Container size="md">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
           <Heading level={2} className="font-light tracking-tight">
            Common Questions
          </Heading>
        </div>

        <AccordionList
          items={RETREAT_FAQS}
          answerClassName="max-w-2xl"
          questionClassName="lg:text-xl"
        />
      </Container>
    </Section>
  );
}
