import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'Clean BJJ Facility Katy: Location and Amenities on S Mason Rd',
};

const faqs = [
    {
        question: "Does the facility have locker rooms or showers?",
        answer: "We provide dedicated changing areas and facilities to ensure the convenience of our students training before or after work."
    },
    {
        question: "How often are the training mats cleaned?",
        answer: "We maintain germ-free facilities, prioritizing hygiene by cleaning the mats daily and thoroughly, adhering to a high standard of safety and cleanliness."
    },
    {
        question: "Is there parking available at the location?",
        answer: "Yes, ample, dedicated parking is available directly outside our facility on S Mason Rd for the convenience of all students and visitors."
    }
];

export default function FacilityPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Does the facility have locker rooms or showers?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We provide dedicated changing areas and facilities to ensure the convenience of our students training before or after work. [6]"
                }
            },
            {
                "@type": "Question",
                "name": "How often are the training mats cleaned?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We maintain germ-free facilities, prioritizing hygiene by cleaning the mats daily and thoroughly, adhering to a high standard of safety and cleanliness. [10]"
                }
            },
            {
                "@type": "Question",
                "name": "Is there parking available at the location?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, ample, dedicated parking is available directly outside our facility on S Mason Rd for the convenience of all students and visitors."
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
            State-of-the-Art Jiu Jitsu Facility and Clean Mats in Katy, TX
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Our facility is located at 1648A S Mason Rd., Katy, Texas 77450 , providing a convenient and highly accessible training location. We pride ourselves on maintaining a safe and professional environment, with germ-free facilities to match the highest standards. Our space is optimized for BJJ and grappling, ensuring ample mat space for training, and we provide modern amenities, including dedicated changing areas.
          </p>
        </div>
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            Facility pictures and details coming soon...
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
