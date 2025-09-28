import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'Homeschool Martial Arts Program Katy: P.E. Certified Jiu Jitsu Instruction',
};

const faqs = [
    {
        question: "Can these classes count toward my child’s P.E. requirement?",
        answer: "Yes, the program emphasizes physical fitness, helping children build strength, flexibility, and overall health, fulfilling the physical activity goals often associated with P.E."
    },
    {
        question: "Are the Homeschool classes different from the standard Kids Program?",
        answer: "Yes, while the core art is the same, Homeschool classes are scheduled during daytime hours to align with homeschool schedules and focus on screen-free, dedicated physical instruction."
    },
    {
        question: "What unique benefits does the program offer for homeschool children?",
        answer: "It provides valuable social development and connection with peers, alongside specialized instruction in confidence, discipline, and physical fitness."
    }
];

export default function HomeschoolProgramPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Can these classes count toward my child’s P.E. requirement?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, the program emphasizes physical fitness, helping children build strength, flexibility, and overall health, fulfilling the physical activity goals often associated with P.E. [3]"
                }
            },
            {
                "@type": "Question",
                "name": "Are the Homeschool classes different from the standard Kids Program?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, while the core art is the same, Homeschool classes are scheduled during daytime hours to align with homeschool schedules and focus on screen-free, dedicated physical instruction. [1]"
                }
            },
            {
                "@type": "Question",
                "name": "What unique benefits does the program offer for homeschool children?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It provides valuable social development and connection with peers, alongside specialized instruction in confidence, discipline, and physical fitness. [1]"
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
            Katy Homeschool Martial Arts: Expert Jiu Jitsu P.E. and Confidence Training
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Reign Jiu Jitsu’s Homeschool Martial Arts Program offers expert Brazilian Jiu Jitsu instruction for children ages 6 and up. Your child will receive expert training from a black belt instructor with a background as a Physical Education and Health teacher. This unique program fulfills P.E. requirements through engaging, screen-free classes that build strength, confidence, and discipline, ensuring physical and mental growth.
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
