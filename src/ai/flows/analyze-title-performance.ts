'use server';

/**
 * @fileOverview A flow that analyzes the SEO performance of a given title.
 *
 * - analyzeTitlePerformance - Analyzes the SEO performance of a title.
 * - AnalyzeTitlePerformanceInput - The input type for the analyzeTitlePerformance function.
 * - AnalyzeTitlePerformanceOutput - The return type for the analyzeTitlePerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTitlePerformanceInputSchema = z.object({
  title: z.string().describe('The title to analyze.'),
  keywords: z.string().describe('The relevant keywords for the title, comma separated.'),
  shopeeStructure: z.string().describe('Shopee recommended structure.'),
});
export type AnalyzeTitlePerformanceInput = z.infer<typeof AnalyzeTitlePerformanceInputSchema>;

const AnalyzeTitlePerformanceOutputSchema = z.object({
  seoScore: z.number().describe('A score representing the SEO performance of the title.'),
  keywordRelevance: z.string().describe('An analysis of the relevance of the keywords in the title.'),
  lengthAnalysis: z.string().describe('An analysis of the title length.'),
  structureAdherence: z.string().describe('An analysis of how well the title adheres to the recommended Shopee structure.'),
  overallAnalysis: z.string().describe('An overall analysis of the title SEO performance.'),
});
export type AnalyzeTitlePerformanceOutput = z.infer<typeof AnalyzeTitlePerformanceOutputSchema>;

export async function analyzeTitlePerformance(input: AnalyzeTitlePerformanceInput): Promise<AnalyzeTitlePerformanceOutput> {
  return analyzeTitlePerformanceFlow(input);
}

const analyzeTitlePerformancePrompt = ai.definePrompt({
  name: 'analyzeTitlePerformancePrompt',
  input: {schema: AnalyzeTitlePerformanceInputSchema},
  output: {schema: AnalyzeTitlePerformanceOutputSchema},
  prompt: `You are an SEO expert specializing in analyzing product titles for e-commerce platforms like Shopee.

You will analyze the given product title based on the following criteria:

*   Keyword Relevance: How well the title incorporates the provided keywords.
*   Length Analysis: Whether the title is within the recommended character limit (60 characters).
*   Structure Adherence: How well the title adheres to the recommended Shopee structure: {{{shopeeStructure}}}

Provide a SEO score from 0 to 100.

Title: {{{title}}}
Keywords: {{{keywords}}}

Return the analysis in JSON format.
`,
});

const analyzeTitlePerformanceFlow = ai.defineFlow(
  {
    name: 'analyzeTitlePerformanceFlow',
    inputSchema: AnalyzeTitlePerformanceInputSchema,
    outputSchema: AnalyzeTitlePerformanceOutputSchema,
  },
  async input => {
    const {output} = await analyzeTitlePerformancePrompt(input);
    return output!;
  }
);
