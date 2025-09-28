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
import { faqs } from '@/lib/constants';

export default function InstructorsPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Our Instructors
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Meet the dedicated team of world-class instructors at Reign Jiu
            Jitsu.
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
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Have questions? We have answers.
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
