'use server';

import {
  generateEATContent,
  GenerateEATContentInput,
} from '@/ai/flows/generate-eat-content';
import {
  generateSeoOptimizedFaqs,
  GenerateSeoOptimizedFaqsInput,
} from '@/ai/flows/generate-seo-optimized-faqs';
import { z } from 'zod';

const eatContentSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters'),
  keywords: z.string().min(3, 'Keywords must be at least 3 characters'),
});

const faqSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters'),
  keywords: z.string().min(3, 'Keywords must be at least 3 characters'),
  competitorAnalysis: z.string().min(10, 'Competitor analysis must be at least 10 characters'),
});

export async function generateEATAction(
  prevState: any,
  formData: FormData
) {
  const validatedFields = eatContentSchema.safeParse({
    topic: formData.get('topic'),
    keywords: formData.get('keywords'),
  });

  if (!validatedFields.success) {
    return {
      type: 'eat' as const,
      status: 'error' as const,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: GenerateEATContentInput = {
      ...validatedFields.data,
      instructorName: 'Pablo Silva',
      instructorCredentials:
        'Multiple-time BJJ World Champion, 4th Degree Black Belt under Gracie family, Head Instructor at Reign BJJ',
    };
    const result = await generateEATContent(input);
    return { type: 'eat' as const, status: 'success' as const, data: result };
  } catch (error) {
    console.error(error);
    return {
      type: 'eat' as const,
      status: 'error' as const,
      message: 'Failed to generate content. Please try again.',
    };
  }
}

export async function generateFaqAction(
  prevState: any,
  formData: FormData
) {
    const validatedFields = faqSchema.safeParse({
        topic: formData.get('topic'),
        keywords: formData.get('keywords'),
        competitorAnalysis: formData.get('competitorAnalysis'),
    });

    if (!validatedFields.success) {
        return {
            type: 'faq' as const,
            status: 'error' as const,
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const input: GenerateSeoOptimizedFaqsInput = validatedFields.data;
        const result = await generateSeoOptimizedFaqs(input);
        return { type: 'faq' as const, status: 'success' as const, data: result };
    } catch (error) {
        console.error(error);
        return {
            type: 'faq' as const,
            status: 'error' as const,
            message: 'Failed to generate FAQs. Please try again.',
        };
    }
}
