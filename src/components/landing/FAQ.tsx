import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How are my scores turned into a draw entry?",
    a: "Your most recent five Stableford scores form your entry numbers. New scores replace your oldest automatically — only the latest five count.",
  },
  {
    q: "What happens if no one matches all five numbers?",
    a: "The 5-match jackpot share rolls over to next month, growing the pool. The 4- and 3-match tiers always pay out and are split equally between tier winners.",
  },
  {
    q: "How is the charity contribution handled?",
    a: "A minimum of 10% of every membership goes to the charity you select at signup. You can raise that percentage anytime, or send a separate one-off donation.",
  },
  {
    q: "Do I need to verify if I win?",
    a: "Yes — winners upload a screenshot of their scores from the source platform. An admin reviews and approves before payout is marked Paid.",
  },
  {
    q: "Can I cancel?",
    a: "Anytime, from your dashboard. You'll keep access until the end of your current billing period.",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">FAQ</p>
        <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          Quick answers.
        </h2>

        <Accordion type="single" collapsible className="mt-10">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`i-${i}`} className="border-border">
              <AccordionTrigger className="text-left font-display text-lg font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
