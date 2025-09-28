'use client';
import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, MapPin, Phone } from 'lucide-react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

// This is a client component, so we can't use metadata export
// Instead, we can set it in the parent layout or in a wrapper component.

const faqs = [
    {
        question: "What is the best time to call the academy?",
        answer: "The best time to reach our front desk staff is typically during the late afternoon or early evening, just before the main class schedule begins."
    },
    {
        question: "Where is the academy located?",
        answer: "Reign BJJ is located at 1648A S Mason Rd, Katy, Texas 77450. The address is consistent across all our online listings for easy navigation."
    },
    {
        question: "Is there an enrollment fee when signing up for a membership?",
        answer: "All specific details regarding enrollment fees and complimentary items, such as the Gi (uniform), are provided during the sign-up process after your trial class."
    }
];

export default function BookTrialPage() {
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. We'll be in touch shortly to schedule your free trial.",
    });
    (event.target as HTMLFormElement).reset();
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What is the best time to call the academy?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The best time to reach our front desk staff is typically during the late afternoon or early evening, just before the main class schedule begins."
            }
        },
        {
            "@type": "Question",
            "name": "Where is the academy located?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Reign BJJ is located at 1648A S Mason Rd, Katy, Texas 77450. The address is consistent across all our online listings for easy navigation. [1]"
            }
        },
        {
            "@type": "Question",
            "name": "Is there an enrollment fee when signing up for a membership?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "All specific details regarding enrollment fees and complimentary items, such as the Gi (uniform), are provided during the sign-up process after your trial class."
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
    <div className="container mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Start Your Jiu Jitsu Journey: Book Your Trial Class Today!
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Ready to begin your training? Contact Reign BJJ today to book your trial class and experience world-class instruction. Our team is ready to answer questions about our Kids, Adult, and Homeschool programs. You can reach us directly by phone at 713-446-6008 or visit our location at 1648A S Mason Rd, Katy, Texas 77450. Fill out the short form on this page for the fastest response.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2">
        <div>
          <h2 className="font-headline text-2xl font-bold">Contact Us</h2>
          <p className="mt-2 text-muted-foreground">
            We're here to answer any questions you have.
          </p>
          <div className="mt-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Our Location</h3>
                <p className="text-muted-foreground">1648A S Mason Rd, Katy, Texas 77450</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Call Us</h3>
                <p className="text-muted-foreground">713-446-6008</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Email Us</h3>
                <p className="text-muted-foreground">contact@reignjiujitsu.com</p>
              </div>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Book Your Free Trial</CardTitle>
            <CardDescription>
              No commitment. No experience necessary.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Your Name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your@email.com" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number (Optional)</Label>
                <Input id="phone" type="tel" placeholder="713-446-6008" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Any questions?</Label>
                <Textarea id="message" placeholder="Let us know if you have any questions before your trial." />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Submit Request
              </Button>
            </form>
          </CardContent>
        </Card>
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
