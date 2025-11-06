'use server';

/**
 * @fileOverview Generates SEO-optimized titles for a product, incorporating keywords and adhering to character limits.
 *
 * - generateOptimizedTitles - A function that generates SEO-optimized titles.
 * - GenerateOptimizedTitlesInput - The input type for the generateOptimizedTitles function.
 * - GenerateOptimizedTitlesOutput - The return type for the generateOptimizedTitles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOptimizedTitlesInputSchema = z.object({
  productName: z.string().describe('The name of the product (e.g., March 25).'),
  keywords: z.array(z.string()).describe('An array of keywords to include in the title (e.g., [25, Março]).'),
  keyBenefit: z.string().describe('The key benefit of the product.'),
  brand: z.string().describe('The brand of the product.'),
  model: z.string().describe('The model of the product.'),
  mainFeature: z.string().describe('The main feature of the product.'),
  sizeOrColor: z.string().describe('The size or color of the product.'),
});
export type GenerateOptimizedTitlesInput = z.infer<typeof GenerateOptimizedTitlesInputSchema>;

const GenerateOptimizedTitlesOutputSchema = z.object({
  titles: z.array(z.string()).describe('An array of 5 SEO-optimized titles.'),
});
export type GenerateOptimizedTitlesOutput = z.infer<typeof GenerateOptimizedTitlesOutputSchema>;

export async function generateOptimizedTitles(input: GenerateOptimizedTitlesInput): Promise<GenerateOptimizedTitlesOutput> {
  return generateOptimizedTitlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOptimizedTitlesPrompt',
  input: {schema: GenerateOptimizedTitlesInputSchema},
  output: {schema: GenerateOptimizedTitlesOutputSchema},
  prompt: `You are an SEO expert specializing in optimizing product titles for Shopee.

  Generate 5 SEO-optimized titles for the product '{{productName}}'. Each title must:
  - Be no more than 60 characters.
  - Include the keywords: {{keywords}}.
  - Highlight the product's key benefit: {{keyBenefit}}.
  - Adhere to Shopee's recommended format: [Marca] [Modelo] [Principal Característica] [preta/Tamanho media]

  The product details are:
  - Brand: {{brand}}
  - Model: {{model}}
  - Main Feature: {{mainFeature}}
  - Size or Color: {{sizeOrColor}}

  Return the titles as a JSON array.
  `,
});

const generateOptimizedTitlesFlow = ai.defineFlow(
  {
    name: 'generateOptimizedTitlesFlow',
    inputSchema: GenerateOptimizedTitlesInputSchema,
    outputSchema: GenerateOptimizedTitlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
