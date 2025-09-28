import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import { programs } from '@/lib/constants';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'Specialized Jiu Jitsu & Grappling Programs in Katy for All Ages and Levels',
};

const programDetails = {
    'BJJ Fundamentals': {
        audience: 'Beginners, white belts, those returning after a break.',
        focus: ['Core Positions (Guard, Mount, Side Control)', 'Fundamental Submissions', 'Positional Escapes', 'Self-Defense Concepts'],
    },
    'Advanced Gi': {
        audience: 'Blue belts and above, active competitors.',
        focus: ['Advanced Sweeps and Submissions', 'Competition Strategy', 'In-depth Positional Study', 'High-Intensity Sparring'],
    },
    'No-Gi Grappling': {
        audience: 'All levels welcome, ideal for wrestlers and MMA fighters.',
        focus: ['Takedowns and Clinch Work', 'Leg Lock Systems (Entries & Defense)', 'Submission Chains', 'Pace and Cardio Conditioning'],
    },
    'Kids BJJ (Ages 5-12)': {
        audience: 'Children aged 5 to 12, all experience levels.',
        focus: ['Anti-Bullying Techniques', 'Coordination and Body Awareness', 'Discipline and Respect', 'Teamwork through BJJ Games'],
    },
}

type ProgramTitle = keyof typeof programDetails;

const faqs = [
    {
        question: "Are there different pricing tiers for the programs?",
        answer: "Yes, our group memberships range from one class per week ($129/month) to unlimited classes ($199/month), with Private Lessons available at $170 per session."
    },
    {
        question: "How does the training help members prepare for competition?",
        answer: "We offer a dedicated Competition Training program with customized fitness, key nutrition strategies, and coaching from a World Champion Black Belt."
    },
    {
        question: "Do you offer a trial for prospective students?",
        answer: "Yes, prospective students are encouraged to book a trial class to experience the training and community firsthand."
    }
];

export default function ProgramsPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Are there different pricing tiers for the programs?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, our group memberships range from one class per week ($129/month) to unlimited classes ($199/month), with Private Lessons available at $170 per session. [2]"
                }
            },
            {
                "@type": "Question",
                "name": "How does the training help members prepare for competition?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We offer a dedicated Competition Training program with customized fitness, key nutrition strategies, and coaching from a World Champion Black Belt. [1]"
                }
            },
            {
                "@type": "Question",
                "name": "Do you offer a trial for prospective students?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, prospective students are encouraged to book a trial class to experience the training and community firsthand."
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
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Specialized Jiu Jitsu and Grappling Programs in Katy, TX
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Reign BJJ is the first academy in Southwest Texas to offer our unique brand of Jiu Jitsu, providing the highest-quality training in Katy. We offer comprehensive programs that cater to every goal: from fundamental training for beginners, through specialized Kids, Homeschool, and Adult programs, to elite Competition Training and high-value Private Lessons. Our focus is helping our members lose weight, build fitness, and prepare for competition.
        </p>
      </div>

      <div className="mt-16 space-y-16">
        {programs.map((program, index) => {
          const details = programDetails[program.title as ProgramTitle];
          const programImage = placeholderImages.find(p => p.id === program.imageId);
          return (
            <Card key={program.title} className="overflow-hidden shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className={`relative min-h-[300px] w-full ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                        {programImage && (
                            <Image
                                src={programImage.imageUrl}
                                alt={programImage.description}
                                fill
                                className="object-cover"
                                data-ai-hint={programImage.imageHint}
                            />
                        )}
                    </div>
                    <div className="p-8">
                        <h2 className="font-headline text-3xl font-bold">{program.title}</h2>
                        <p className="mt-4 text-lg text-muted-foreground">{program.description}</p>
                        
                        <div className="mt-6">
                            <h3 className="font-semibold text-foreground">Best For:</h3>
                            <p className="text-muted-foreground">{details.audience}</p>
                        </div>
                        
                        <div className="mt-6">
                            <h3 className="font-semibold text-foreground">Class Focus:</h3>
                            <ul className="mt-2 space-y-2">
                                {details.focus.map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3">
                                        <CheckCircle className="h-5 w-5 text-primary" />
                                        <span className="text-muted-foreground">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </Card>
          )
        })}
      </div>

       <div className="text-center mt-20">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to Begin?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Your first step towards mastery is just a click away.
            </p>
            <Button asChild size="lg" className="mt-8">
                <Link href="/book-trial">
                  Book Your Free Trial Class
                </Link>
              </Button>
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
