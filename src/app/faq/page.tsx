import { Metadata } from 'next';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'Central FAQ: Membership Cost, Trial Process, and Policies at Reign BJJ Katy',
};
  
const faqs = [
    {
        question: "What benefits are included with the Unlimited classes Membership?",
        answer: "The Unlimited Membership includes access to all Gi and No-Gi classes, a complimentary Gi, a complimentary Private Lesson, and access to special invitation-only classes like 'Fight Club Fridays.'"
    },
    {
        question: "What is the process for booking a trial class?",
        answer: "You can book your trial class by filling out the short form on the Contact Us page or calling the academy at 713-446-6008."
    },
    {
        question: "Does my membership include Gi and No-Gi training access?",
        answer: "Yes, our Two Classes per Week and Unlimited Memberships include access to both Gi and No-Gi classes."
    }
];
  
export default function FAQPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What benefits are included with the Unlimited classes Membership?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The Unlimited Membership includes access to all Gi and No-Gi classes, a complimentary Gi, a complimentary Private Lesson, and access to special invitation-only classes like 'Fight Club Fridays.' [2]"
                }
            },
            {
                "@type": "Question",
                "name": "What is the process for booking a trial class?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can book your trial class by filling out the short form on the Contact Us page or calling the academy at 713-446-6008. [1]"
                }
            },
            {
                "@type": "Question",
                "name": "Does my membership include Gi and No-Gi training access?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, our Two Classes per Week and Unlimited Memberships include access to both Gi and No-Gi classes. [2]"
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
        <section className="bg-background py-16 sm:py-24">
            <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Frequently Asked Questions (FAQ) for Reign BJJ Katy
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Find quick answers to the most common questions about memberships, pricing, class access, and our policies. Our goal is to ensure full transparency regarding the value of our training, which ranges from $129 to $199 per month for group classes. Use this page to clarify any details before you book your trial class.
                </p>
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
