import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'Private Jiu Jitsu Lessons Katy: One-on-One Training with the Coach',
};

const faqs = [
    {
        question: "Can I share a Private Lesson with a friend?",
        answer: "Yes, private lessons offer the flexibility to work with the coach on a one-on-one basis or in a small group environment, allowing you to train with a partner or small group."
    },
    {
        question: "Are Private Lessons suitable for complete beginners?",
        answer: "Absolutely. Beginners often find that private lessons help them build a solid foundation and confidence faster, making their subsequent transition into group classes more effective and enjoyable."
    },
    {
        question: "How do I book a private lesson?",
        answer: "You can book a private lesson by filling out the form on this page or contacting us directly to align the Coach's schedule with your availability."
    }
];

export default function PrivateLessonsPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Can I share a Private Lesson with a friend?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, private lessons offer the flexibility to work with the coach on a one-on-one basis or in a small group environment, allowing you to train with a partner or small group."
                }
            },
            {
                "@type": "Question",
                "name": "Are Private Lessons suitable for complete beginners?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely. Beginners often find that private lessons help them build a solid foundation and confidence faster, making their subsequent transition into group classes more effective and enjoyable. [2]"
                }
            },
            {
                "@type": "Question",
                "name": "How do I book a private lesson?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can book a private lesson by filling out the form on this page or contacting us directly to align the Coach's schedule with your availability."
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
                Private Jiu Jitsu Lessons in Katy: Accelerated Learning & One-on-One Expertise
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Private lessons give you the opportunity to work with the Coach one-on-one or in a small group environment. Our one-on-one approach gets you results quicker than group classes, whether you’re perfecting techniques, improving fitness, or mastering new moves. Private training is great for all ages; kids build confidence quickly, and adults gain a solid foundation, making group classes more effective. At just $170 per session, you’re investing in exceptional quality and accelerated growth.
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
