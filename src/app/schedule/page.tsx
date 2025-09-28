import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'Reign BJJ Class Schedule: Morning, Noon, and Evening Training Times',
};

const faqs = [
    {
        question: "Are there separate classes for Gi and No-Gi training?",
        answer: "Our schedule strategically separates Gi (uniform) and No-Gi (athletic wear) classes throughout the week to ensure comprehensive training in both disciplines."
    },
    {
        question: "Is the schedule consistent on weekends?",
        answer: "Our weekend schedule typically includes morning classes and open mat sessions. Please check the current schedule page for specific Saturday and Sunday times."
    }
];

export default function SchedulePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Are there separate classes for Gi and No-Gi training?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Our schedule strategically separates Gi (uniform) and No-Gi (athletic wear) classes throughout the week to ensure comprehensive training in both disciplines."
            }
        },
        {
            "@type": "Question",
            "name": "Is the schedule consistent on weekends?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Our weekend schedule typically includes morning classes and open mat sessions. Please check the current schedule page for specific Saturday and Sunday times."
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
            View the Daily Jiu Jitsu Class Schedule for Reign BJJ Katy
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Access our comprehensive daily schedule covering all programs, including Kids Jiu Jitsu, Adult Fundamentals, Competition Training, and Open Mat sessions. We offer flexible training times, including morning BJJ classes, noon sessions for those on break, and evening classes to accommodate busy professionals. Select your class time and book your first trial session today.
          </p>
        </div>
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">Schedule coming soon...</p>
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
