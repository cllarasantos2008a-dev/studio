'use server';

import { generateOptimizedTitles, GenerateOptimizedTitlesInput } from '@/ai/flows/generate-optimized-titles';
import { analyzeTitlePerformance, AnalyzeTitlePerformanceOutput } from '@/ai/flows/analyze-title-performance';
import { seoFormSchema, type SeoFormValues } from '@/lib/schema';

export interface OptimizedTitleResult {
  title: string;
  analysis: AnalyzeTitlePerformanceOutput;
}

export interface ActionState {
  success: boolean;
  results?: OptimizedTitleResult[];
  error?: string;
}

export async function generateAndAnalyzeTitles(data: SeoFormValues): Promise<ActionState> {
  const validatedFields = seoFormSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      success: false,
      error: 'Invalid input data.',
    };
  }

  const { keywords, ...rest } = validatedFields.data;
  const keywordsArray = keywords.split(',').map(k => k.trim());

  const aiInput: GenerateOptimizedTitlesInput = {
    ...rest,
    keywords: keywordsArray,
  };

  try {
    const generated = await generateOptimizedTitles(aiInput);
    if (!generated.titles || generated.titles.length === 0) {
      return { success: false, error: 'A IA não conseguiu gerar títulos. Tente refinar suas entradas.' };
    }

    const analysisPromises = generated.titles.map(title =>
      analyzeTitlePerformance({
        title,
        keywords: keywordsArray.join(', '),
        shopeeStructure: '[Marca] [Modelo] [Principal Característica] [cor/tamanho]',
      })
    );

    const analyses = await Promise.all(analysisPromises);

    const results = generated.titles.map((title, index) => ({
      title,
      analysis: analyses[index],
    }));

    return { success: true, results };
  } catch (error) {
    console.error('Error during AI processing:', error);
    return { success: false, error: 'Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente.' };
  }
}
