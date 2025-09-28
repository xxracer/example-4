import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: 'Kids Jiu Jitsu Classes in Katy, TX: Confidence, Focus, and Anti-Bullying',
};

const faqs = [
    {
      question: "How does Jiu Jitsu help with anti-bullying?",
      answer: "Through consistent training, children build strong physical confidence and mental discipline. This self-assurance is the most effective tool in preventing and diffusing bullying situations."
    },
    {
      question: "Do the Kids classes teach grappling or striking?",
      answer: "We focus primarily on the fundamentals of grappling (Jiu Jitsu), which includes takedowns, control positions, and submissions, all taught in a safe and supportive manner."
    },
    {
      question: "What gear is required for my child's first class?",
      answer: "For the trial class, comfortable athletic wear is sufficient. If you enroll in an Unlimited Membership, a complimentary Gi (uniform) is often provided."
    }
];

export default function KidsProgramPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How does Jiu Jitsu help with anti-bullying?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Through consistent training, children build strong physical confidence and mental discipline. This self-assurance is the most effective tool in preventing and diffusing bullying situations."
        }
      },
      {
        "@type": "Question",
        "name": "Do the Kids classes teach grappling or striking?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We focus primarily on the fundamentals of grappling (Jiu Jitsu), which includes takedowns, control positions, and submissions, all taught in a safe and supportive manner. [1]"
        }
      },
      {
        "@type": "Question",
        "name": "What gear is required for my child's first class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For the trial class, comfortable athletic wear is sufficient. If you enroll in an Unlimited Membership, a complimentary Gi (uniform) is often provided. [2]"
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
            High-Quality Kids Jiu Jitsu Training: Confidence, Discipline, and Anti-Bullying in Katy
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Our Kids Jiu Jitsu program focuses on teaching the fundamentals of Jiu Jitsu while instilling strong core values, leadership skills, and character development. We provide a safe, high-quality environment where children ages 6 and up can connect with new friends and mentors. Consistent training helps your child build strength, flexibility, and the self-assurance needed to navigate social challenges and prevent bullying.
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
