'use server';
/**
 * @fileOverview A flow to generate SEO-optimized FAQs based on competitor analysis.
 *
 * - generateSeoOptimizedFaqs - A function that generates SEO optimized FAQs.
 * - GenerateSeoOptimizedFaqsInput - The input type for the generateSeoOptimizedFaqs function.
 * - GenerateSeoOptimizedFaqsOutput - The return type for the generateSeoOptimizedFaqs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSeoOptimizedFaqsInputSchema = z.object({
  topic: z.string().describe('The main topic for the FAQs, e.g., Brazilian Jiu-Jitsu.'),
  keywords: z.string().describe('Comma-separated list of relevant keywords for SEO optimization, e.g., BJJ, grappling, self-defense.'),
  competitorAnalysis: z.string().describe('Analysis of competitor FAQs, including common questions and keywords.'),
});
export type GenerateSeoOptimizedFaqsInput = z.infer<typeof GenerateSeoOptimizedFaqsInputSchema>;

const GenerateSeoOptimizedFaqsOutputSchema = z.object({
  faqList: z.array(
    z.object({
      question: z.string().describe('The FAQ question.'),
      answer: z.string().describe('The SEO-optimized answer to the FAQ question.'),
    })
  ).describe('A list of SEO-optimized FAQs.'),
});
export type GenerateSeoOptimizedFaqsOutput = z.infer<typeof GenerateSeoOptimizedFaqsOutputSchema>;

export async function generateSeoOptimizedFaqs(input: GenerateSeoOptimizedFaqsInput): Promise<GenerateSeoOptimizedFaqsOutput> {
  return generateSeoOptimizedFaqsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSeoOptimizedFaqsPrompt',
  input: {schema: GenerateSeoOptimizedFaqsInputSchema},
  output: {schema: GenerateSeoOptimizedFaqsOutputSchema},
  prompt: `You are an expert in generating SEO-optimized FAQs for websites.

  Based on the provided topic, keywords, and competitor analysis, generate a list of FAQs that are optimized for search engines.  Include structured data markup (e.g., JSON-LD) where appropriate to enhance search engine visibility.  Consider the intent of users searching for information on this topic.

  Topic: {{{topic}}}
  Keywords: {{{keywords}}}
  Competitor Analysis: {{{competitorAnalysis}}}

  Format the output as a JSON array of objects, each with a "question" and an "answer" field.

  Example:
  [
    {
      "question": "What are the benefits of Brazilian Jiu-Jitsu?",
      "answer": "Brazilian Jiu-Jitsu offers numerous benefits, including improved physical fitness, self-defense skills, increased confidence, and stress reduction.  Our BJJ program focuses on practical techniques and real-world applications."
    },
    {
      "question": "How do I get started with BJJ?",
      "answer": "Getting started with BJJ is easy!  Simply book your trial class via the big red button on this page!"
    }
  ]

  Ensure that the answers are concise, informative, and incorporate the provided keywords naturally. Prioritize questions that address common user queries and search intents related to the topic.
  `,
});

const generateSeoOptimizedFaqsFlow = ai.defineFlow(
  {
    name: 'generateSeoOptimizedFaqsFlow',
    inputSchema: GenerateSeoOptimizedFaqsInputSchema,
    outputSchema: GenerateSeoOptimizedFaqsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
