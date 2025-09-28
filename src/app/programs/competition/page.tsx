import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
    title: 'Competition Training Katy: World Champion BJJ Coaching & Customized Fitness',
};

const faqs = [
    {
        question: "Does the program include nutritional guidance?",
        answer: "Yes, our customized training includes key nutrition strategies and advice from a dedicated coach to optimize weight cuts and maximize in-competition performance."
    },
    {
        question: "How does Pablo Silva’s experience benefit competition students?",
        answer: "Students receive instruction directly from a former IBJJF World Champion (2010), ensuring access to proven, high-level techniques and competitive strategies that only an elite competitor can provide."
    },
    {
        question: "Is competition mandatory if I join this program?",
        answer: "No, competition is not mandatory. Many students join to achieve peak physical condition and master advanced techniques, regardless of their intent to compete."
    }
];

export default function CompetitionTrainingPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Does the program include nutritional guidance?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, our customized training includes key nutrition strategies and advice from a dedicated coach to optimize weight cuts and maximize in-competition performance. [1]"
                }
            },
            {
                "@type": "Question",
                "name": "How does Pablo Silva’s experience benefit competition students?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Students receive instruction directly from a former IBJJF World Champion (2010), ensuring access to proven, high-level techniques and competitive strategies that only an elite competitor can provide. [7]"
                }
            },
            {
                "@type": "Question",
                "name": "Is competition mandatory if I join this program?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No, competition is not mandatory. Many students join to achieve peak physical condition and master advanced techniques, regardless of their intent to compete."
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
                    Elite Competition Jiu Jitsu Training: Customized Fitness Led by a World Champion
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Elevate your performance with our Competition Training program, giving you access to 100% customized fitness on a flexible schedule. You benefit from the direct coaching and high-level strategy of a World Champion Black Belt, Pablo Silva. Our program includes goal-oriented workouts, key nutrition strategies, and expert advice to ensure you are physically and mentally ready to compete at local events, such as those that attract competitors like Gracie Barra Katy and BJJ Revolution Team.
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
