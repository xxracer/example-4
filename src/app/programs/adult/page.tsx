import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'Adult Brazilian Jiu Jitsu in Katy: Weight Loss, Self-Defense & Stress Relief',
};

const faqs = [
    {
        question: "Does the training cover self-defense techniques?",
        answer: "Jiu Jitsu is an inherently effective self-defense system. Our curriculum incorporates techniques for real-life situations, focusing on controlling an opponent regardless of size or strength."
    },
    {
        question: "Are there morning, noon, or evening classes available?",
        answer: "We schedule classes to fit various adult routines, including morning BJJ classes, noon classes for lunch breaks, and evening classes after work, similar to competitors, offering great flexibility."
    }
];

export default function AdultProgramPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Does the training cover self-defense techniques?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Jiu Jitsu is an inherently effective self-defense system. Our curriculum incorporates techniques for real-life situations, focusing on controlling an opponent regardless of size or strength. [4, 5]"
                }
            },
            {
                "@type": "Question",
                "name": "Are there morning, noon, or evening classes available?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We schedule classes to fit various adult routines, including morning BJJ classes, noon classes for lunch breaks, and evening classes after work, similar to competitors, offering great flexibility. [6]"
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
                Adult Jiu Jitsu Classes in Katy, TX: Fitness, Self-Defense, and Stress Reduction
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Brazilian Jiu Jitsu is more than a martial art—it's a combat sport, a self-defense system, and an effective fitness program. Join us at Reign Jiu Jitsu in Katy for: sustainable weight loss & lean muscle gain; improved confidence & boosted energy; and reduced stress for better sleep. Whether you're a complete beginner or an experienced practitioner coming from Lumberton or Nederland, our compassionate instructors will guide you to success.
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
