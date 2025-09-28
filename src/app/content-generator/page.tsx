'use client';

import { useFormState, useFormStatus } from 'react-dom';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { generateEATAction, generateFaqAction } from '../actions';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating...' : children}
    </Button>
  );
}

function EATContentForm() {
  const [state, formAction] = useFormState(generateEATAction, null);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.status === 'success') {
      toast({ title: 'Content Generated!' });
    } else if (state?.status === 'error' && state.message) {
      toast({ title: 'Error', description: state.message, variant: 'destructive' });
    }
  }, [state, toast]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">E-A-T Content Generator</CardTitle>
          <CardDescription>
            Create content that highlights instructor expertise and builds trust.
          </CardDescription>
        </CardHeader>
        <form ref={formRef} action={formAction}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="eat-topic">Topic</Label>
              <Input
                id="eat-topic"
                name="topic"
                placeholder="e.g., 'Benefits of BJJ for self-defense'"
              />
              {state?.errors?.topic && (
                <p className="text-sm text-destructive">{state.errors.topic[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="eat-keywords">SEO Keywords</Label>
              <Input
                id="eat-keywords"
                name="keywords"
                placeholder="e.g., 'BJJ, self-defense, martial arts'"
              />
              {state?.errors?.keywords && (
                <p className="text-sm text-destructive">{state.errors.keywords[0]}</p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton>Generate Content</SubmitButton>
          </CardFooter>
        </form>
      </Card>
      <Card className="min-h-[300px]">
        <CardHeader>
          <CardTitle className="font-headline">Generated Output</CardTitle>
        </CardHeader>
        <CardContent>
          {state?.status === 'success' && state.data && (
            <div className="space-y-4">
              <h3 className="font-bold text-lg">{state.data.title}</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{state.data.content}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function FaqGeneratorForm() {
  const [state, formAction] = useFormState(generateFaqAction, null);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.status === 'success') {
      toast({ title: 'FAQs Generated!' });
    } else if (state?.status === 'error' && state.message) {
      toast({ title: 'Error', description: state.message, variant: 'destructive' });
    }
  }, [state, toast]);
    
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">FAQ Generator</CardTitle>
          <CardDescription>
            Generate SEO-optimized FAQs based on competitor analysis.
          </CardDescription>
        </CardHeader>
        <form ref={formRef} action={formAction}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="faq-topic">Main Topic</Label>
              <Input id="faq-topic" name="topic" placeholder="e.g., 'Brazilian Jiu-Jitsu'" />
              {state?.errors?.topic && <p className="text-sm text-destructive">{state.errors.topic[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="faq-keywords">Keywords</Label>
              <Input id="faq-keywords" name="keywords" placeholder="BJJ, grappling, self-defense" />
              {state?.errors?.keywords && <p className="text-sm text-destructive">{state.errors.keywords[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="faq-competitor">Competitor Analysis</Label>
              <Textarea
                id="faq-competitor"
                name="competitorAnalysis"
                placeholder="Paste competitor FAQ questions or common themes..."
                rows={5}
              />
              {state?.errors?.competitorAnalysis && <p className="text-sm text-destructive">{state.errors.competitorAnalysis[0]}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton>Generate FAQs</SubmitButton>
          </CardFooter>
        </form>
      </Card>
      <Card className="min-h-[300px]">
        <CardHeader>
          <CardTitle className="font-headline">Generated FAQs</CardTitle>
        </CardHeader>
        <CardContent>
          {state?.status === 'success' && state.data && (
            <Accordion type="single" collapsible className="w-full">
              {state.data.faqList.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function ContentGeneratorPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:py-24">
      <div className="text-center mb-16">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Content Authority Studio
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Leverage AI to create expert, SEO-optimized content for your website.
        </p>
      </div>

      <Tabs defaultValue="eat-content" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="eat-content">E-A-T Content</TabsTrigger>
          <TabsTrigger value="faq-generator">FAQ Generator</TabsTrigger>
        </TabsList>
        <TabsContent value="eat-content" className="mt-8">
          <EATContentForm />
        </TabsContent>
        <TabsContent value="faq-generator" className="mt-8">
          <FaqGeneratorForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
