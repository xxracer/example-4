'use server';

/**
 * @fileOverview This flow generates content highlighting the instructor's expertise and authority (E-A-T).
 *
 * - generateEATContent - A function that generates E-A-T content.
 * - GenerateEATContentInput - The input type for the generateEATContent function.
 * - GenerateEATContentOutput - The return type for the generateEATContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEATContentInputSchema = z.object({
  instructorName: z.string().describe('The name of the instructor.'),
  instructorCredentials: z.string().describe('The credentials of the instructor, including notable achievements.'),
  topic: z.string().describe('The topic for which E-A-T content should be generated.'),
  keywords: z.string().describe('The SEO keywords for which the content should be optimized.'),
});
export type GenerateEATContentInput = z.infer<typeof GenerateEATContentInputSchema>;

const GenerateEATContentOutputSchema = z.object({
  title: z.string().describe('The title of the generated content.'),
  content: z.string().describe('The generated E-A-T content.'),
});
export type GenerateEATContentOutput = z.infer<typeof GenerateEATContentOutputSchema>;

export async function generateEATContent(input: GenerateEATContentInput): Promise<GenerateEATContentOutput> {
  return generateEATContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEATContentPrompt',
  input: {schema: GenerateEATContentInputSchema},
  output: {schema: GenerateEATContentOutputSchema},
  prompt: `You are an expert content writer specializing in creating content that highlights expertise, authoritativeness, and trustworthiness (E-A-T).

You are writing content for the website of {{instructorName}}, a BJJ instructor with the following credentials: {{instructorCredentials}}.

The content should be focused on the topic of {{topic}}, and optimized for the following SEO keywords: {{keywords}}.

Generate a title and content that showcases the instructor's expertise and encourages visitors to book a trial class.

Make sure to include a call to action that encourages visitors to book a trial class.

Ensure the content is SEO-optimized using the provided keywords, by including them naturally in the text.

Title:
Content:`, // Removed redundant output formatting instructions.
});

const generateEATContentFlow = ai.defineFlow(
  {
    name: 'generateEATContentFlow',
    inputSchema: GenerateEATContentInputSchema,
    outputSchema: GenerateEATContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
