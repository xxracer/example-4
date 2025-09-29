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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  ArrowRight,
  Dumbbell,
  Mail,
  MapPin,
  Phone,
  Star,
  Users,
} from 'lucide-react';
import { placeholderImages } from '@/lib/placeholder-images';
import { programs, faqs } from '@/lib/constants';

const reviews = [
  {
    name: 'Alex Johnson',
    review:
      "Reign BJJ has completely transformed my perspective on martial arts. The instructors are world-class, and the community is incredibly supportive. I've never felt stronger or more confident.",
    avatar: 'https://picsum.photos/seed/review1/48/48',
  },
  {
    name: 'Samantha Lee',
    review:
      'The best BJJ gym, period. The attention to detail in the instruction is unmatched. Professor Kim has a way of breaking down complex techniques that makes them easy to understand. Highly recommend!',
    avatar: 'https://picsum.photos/seed/review2/48/48',
  },
  {
    name: 'Michael Chen',
    review:
      "As a parent, I'm so grateful for the kids' program. My son has learned discipline, respect, and how to defend himself, all while having a blast. The coaches are fantastic with children.",
    avatar: 'https://picsum.photos/seed/review3/48/48',
  },
];

export default function Home() {
  const heroImage = placeholderImages.find((p) => p.id === 'hero-bjj');
  const facilityImage = placeholderImages.find((p) => p.id === 'program-advanced');
  const instructorImage = placeholderImages.find((p) => p.id === 'instructor-moon');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section id="hero" className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="relative z-10 mx-auto max-w-4xl px-4">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
              Reign Supreme.
              <br />
              <span className="text-white/90">Train with Champions.</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-200 md:text-xl">
              Unleash your potential at Reign Jiu Jitsu. Under the guidance of our world-renowned instructors, we forge champions on and off the mat.
            </p>
            <div className="mt-10">
              <Button asChild size="lg">
                <Link href="/book-trial">
                  Book Your Trial Class <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section id="welcome" className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Welcome to Reign Jiu Jitsu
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
                  Learn from decorated BJJ Black Belts and a team of expert coaches.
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

      {/* Programs Section */}
      <section id="programs" className="bg-card py-16 sm:py-24">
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

      {/* Our Facility Section */}
      <section id="facility" className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Our Facility
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Our gym is equipped with top-of-the-line mats, strength and conditioning equipment, and ample space to train. We maintain a clean, safe, and motivating environment for all our students.
              </p>
              <Button asChild size="lg" className="mt-8">
                <Link href="/facility">
                  See More Photos <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
            <div className="flex justify-center">
              {facilityImage && (
                <div className="relative h-96 w-full max-w-lg rounded-lg shadow-2xl">
                   <Image
                      src={facilityImage.imageUrl}
                      alt={facilityImage.description}
                      fill
                      className="object-cover rounded-lg"
                      data-ai-hint={facilityImage.imageHint}
                    />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What Our Students Say
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Hear from members of the Reign Jiu Jitsu family.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">"{review.review}"</p>
                </CardContent>
                <CardHeader className="flex-row items-center gap-4 pt-0">
                   <Image
                    src={review.avatar}
                    alt={review.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div>
                    <CardTitle className="text-base font-semibold">{review.name}</CardTitle>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Get In Touch
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Your first class is on us. Fill out the form to book your trial class.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2">
            <div>
              <h3 className="font-headline text-2xl font-bold">Contact Info</h3>
              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Our Location</h4>
                    <p className="text-muted-foreground">1648A S Mason Rd, Katy, Texas 77450</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Call Us</h4>
                    <p className="text-muted-foreground">713-446-6008</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email Us</h4>
                    <p className="text-muted-foreground">contact@reignjiujitsu.com</p>
                  </div>
                </div>
              </div>
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Book Your Trial</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Your Name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your@email.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Any questions?</Label>
                    <Textarea id="message" placeholder="Let us know if you have any questions." />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Submit Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-card py-16 sm:py-24">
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

    