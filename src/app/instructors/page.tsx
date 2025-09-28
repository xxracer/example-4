import { Metadata } from 'next';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { instructors } from '@/lib/constants';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'World Champion BJJ Instructor: Meet Pablo Silva in Katy, TX',
};

const faqs = [
    {
        question: "What belt rank does the Head Instructor hold?",
        answer: "Pablo Silva is a highly accomplished Black Belt, ensuring that students receive instruction at the highest level of technical knowledge and competitive experience."
    },
    {
        question: "What is Pablo Silva's team affiliation?",
        answer: "He is currently affiliated with the ZR Team, having previously represented Gracie Barra – Belo Horizonte."
    },
    {
        question: "Does Pablo Silva teach all of the classes?",
        answer: "Pablo Silva personally oversees and instructs the majority of the adult and advanced classes, including the elite Competition Training program."
    }
];

export default function InstructorsPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What belt rank does the Head Instructor hold?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Pablo Silva is a highly accomplished Black Belt, ensuring that students receive instruction at the highest level of technical knowledge and competitive experience. [7]"
                }
            },
            {
                "@type": "Question",
                "name": "What is Pablo Silva's team affiliation?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "He is currently affiliated with the ZR Team, having previously represented Gracie Barra – Belo Horizonte. [7]"
                }
            },
            {
                "@type": "Question",
                "name": "Does Pablo Silva teach all of the classes?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Pablo Silva personally oversees and instructs the majority of the adult and advanced classes, including the elite Competition Training program."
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
            Meet World Champion Pablo Silva: Black Belt Jiu Jitsu Instruction in Katy, Texas
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Reign BJJ is led by Pablo Silva, a highly decorated Brazilian Jiu Jitsu Black Belt under Marcelo Azevedo and a former Gracie Barra representative, now with ZR Team. Pablo Silva reached the top of the competitive world by winning the IBJJF World Championship in 2010 and holds numerous prestigious titles, including multiple IBJJF World Masters, Pan, and Houston Open titles. Training under Pablo means receiving instruction rooted in verifiable, world-class expertise and competitive success.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-center">
          {instructors.map((instructor) => {
            const instructorImage = placeholderImages.find(
              (p) => p.id === instructor.imageId
            );
            return (
              <Card
                key={instructor.name}
                className="text-center flex flex-col items-center"
              >
                <CardContent className="p-0">
                  {instructorImage && (
                    <div className="relative mx-auto mt-6 h-40 w-40">
                      <Image
                        src={instructorImage.imageUrl}
                        alt={instructor.name}
                        width={160}
                        height={160}
                        className="rounded-full object-cover"
                        data-ai-hint={instructorImage.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">
                      {instructor.name}
                    </CardTitle>
                    <CardDescription>{instructor.title}</CardDescription>
                  </CardHeader>
                </CardContent>
              </Card>
            );
          })}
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
