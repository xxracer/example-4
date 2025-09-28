import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'About Reign BJJ: Our World Champion Method and Commitment to Katy',
};

const faqs = [
    {
        question: "Do you focus more on competition or self-defense?",
        answer: "We integrate both. Jiu Jitsu is fundamentally a self-defense system, but we offer specialized training streams—like our Competition Program—to serve advanced goals."
    },
    {
        question: "Is Reign BJJ involved in the local Katy community?",
        answer: "Yes, we are 100% committed to our community, fostering an awesome, supportive environment for students from Katy and the Greater Katy Area."
    },
    {
        question: "What mental benefits can I expect from the training?",
        answer: "Training leads to improved confidence, boosted energy, reduced stress, and better sleep, contributing to significant mental and spiritual benefits."
    }
];

export default function AboutPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Do you focus more on competition or self-defense?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We integrate both. Jiu Jitsu is fundamentally a self-defense system, but we offer specialized training streams—like our Competition Program—to serve advanced goals. [1, 4]"
                }
            },
            {
                "@type": "Question",
                "name": "Is Reign BJJ involved in the local Katy community?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, we are 100% committed to our community, fostering an awesome, supportive environment for students from Katy and the Greater Katy Area. [4]"
                }
            },
            {
                "@type": "Question",
                "name": "What mental benefits can I expect from the training?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Training leads to improved confidence, boosted energy, reduced stress, and better sleep, contributing to significant mental and spiritual benefits. [4]"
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
            Reign BJJ: Our Mission, Our World Champion Method
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Reign Jiu Jitsu is 100% committed to our community. Our method goes beyond typical martial arts training, combining combat sport, self-defense, and an effective fitness program to deliver holistic results. Whether you are focused on sustainable weight loss, self-defense skills, or mastering the art of Jiu Jitsu, our compassionate, world-class instructors will guide you to success. We welcome students from Katy and surrounding areas like Lumberton and Nederland.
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
