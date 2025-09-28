import Image from 'next/image';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowRight,
  Calendar,
  Dumbbell,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { placeholderImages } from '@/lib/placeholder-images';
import { programs, faqs } from '@/lib/constants';

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-bjj');
  const instructorImage = placeholderImages.find(p => p.id === 'instructor-pablo');

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] min-h-[500px] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="relative z-10 mx-auto max-w-4xl px-4">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-7xl">
              Reign Supreme.
              <br />
              <span className="text-primary">Train with a World Champion.</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
              Unleash your potential at Reign Jiu Jitsu. Under the guidance of world-renowned instructor Professor Moon Kim, we forge champions on and off the mat.
            </p>
            <div className="mt-10">
              <Button asChild size="lg">
                <Link href="/book-trial">
                  Book Your Free Trial Class <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Train With Us?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              We offer more than just classes. We offer a path to mastery.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Star className="h-6 w-6" />
                </div>
                <CardTitle className="font-headline mt-4">World-Class Instruction</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Learn from Professor Moon Kim, a decorated BJJ Black Belt, and his team of expert coaches.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <CardTitle className="font-headline mt-4">Thriving Community</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Join a supportive and competitive family that pushes you to be your best.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Dumbbell className="h-6 w-6" />
                </div>
                <CardTitle className="font-headline mt-4">State-of-the-Art Facility</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Train in a clean, modern, and spacious environment equipped for champions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Find Your Program
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Whether you're a beginner or a seasoned competitor, we have a place for you.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {programs.slice(0, 4).map((program) => {
              const programImage = placeholderImages.find(p => p.id === program.imageId);
              return (
                <Card key={program.title} className="overflow-hidden">
                  {programImage && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={programImage.imageUrl}
                        alt={programImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={programImage.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline">{program.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm line-clamp-3">{program.description}</p>
                    <Button variant="link" asChild className="p-0 mt-4">
                      <Link href="/programs">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/programs">View All Programs</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Meet The Master
              </h2>
              <h3 className="mt-2 font-headline text-2xl font-semibold text-primary">
                Professor Moon Kim, Head Instructor
              </h3>
              <p className="mt-6 text-lg text-muted-foreground">
                With a black belt and years of teaching and competition experience, Professor Moon Kim brings an unparalleled level of expertise. His teaching philosophy combines rigorous technique with a deep respect for the art of Jiu-Jitsu, creating an environment where every student can achieve their personal best.
              </p>
              <Button asChild size="lg" className="mt-8">
                <Link href="/instructor">
                  View Full Profile <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              {instructorImage && (
                <div className="relative h-96 w-80 rounded-lg shadow-2xl">
                   <Image
                      src={instructorImage.imageUrl}
                      alt={instructorImage.description}
                      fill
                      className="object-cover rounded-lg"
                      data-ai-hint={instructorImage.imageHint}
                    />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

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
    </div>
  );
}
