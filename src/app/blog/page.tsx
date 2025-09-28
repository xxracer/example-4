import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'Jiu Jitsu Blog: Expert Training Tips, Self-Defense, and Katy Community News',
};

const faqs = [
    {
        question: "Can I submit an article or suggest a topic for the blog?",
        answer: "We encourage community involvement! Please use our Contact Us page to submit content suggestions or inquire about guest contributions."
    }
];

export default function BlogPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Can I submit an article or suggest a topic for the blog?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We encourage community involvement! Please use our Contact Us page to submit content suggestions or inquire about guest contributions."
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
            Jiu Jitsu Insights and Training Articles: The Reign BJJ Blog
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Dive into our blog for expert Jiu Jitsu insights, technique breakdowns, fitness tips, and community news. We cover topics ranging from self-defense strategies and weight loss optimization to interviews with competitors and coverage of local tournaments. Our goal is to provide valuable, free educational content to support both current students and those new to the world of martial arts.
          </p>
        </div>
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">Blog posts coming soon...</p>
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
