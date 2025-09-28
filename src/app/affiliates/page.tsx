import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'ZR Team Jiu Jitsu Affiliation: Global Training Network',
};

const faqs = [
    {
        question: "Who leads the ZR Team?",
        answer: "The ZR Team is led by Master Ze Radiola, a highly respected figure in the Jiu Jitsu community."
    },
    {
        question: "Does this affiliation cost extra?",
        answer: "No, access to the knowledge and standards set by the ZR Team is included as part of your membership at Reign BJJ."
    }
];

export default function AffiliatesPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Who leads the ZR Team?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The ZR Team is led by Master Ze Radiola, a highly respected figure in the Jiu Jitsu community."
                }
            },
            {
                "@type": "Question",
                "name": "Does this affiliation cost extra?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No, access to the knowledge and standards set by the ZR Team is included as part of your membership at Reign BJJ."
                }
            }
        ]
    };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            ZR Team Affiliate Network: Global Jiu Jitsu Training Access
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Reign BJJ is proud to be part of the global ZR Team affiliate network, led by Master Ze Radiola. This affiliation ensures that our curriculum remains current and consistent with one of the most respected teams in the world. Our students benefit from this global connection, which often grants access to seminars, training camps, and the ability to train at affiliate schools around the world.
          </p>
        </div>
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            Affiliate school information coming soon...
          </p>
        </div>
      </div>
      <section className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="mt-12 w-full">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-left font-headline text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
