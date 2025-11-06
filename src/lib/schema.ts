import { z } from 'zod';

export const seoFormSchema = z.object({
  productName: z.string().min(3, { message: 'O nome do produto deve ter pelo menos 3 caracteres.' }),
  keywords: z.string().min(1, { message: 'Pelo menos uma palavra-chave é necessária.' }),
  keyBenefit: z.string().min(10, { message: 'O benefício principal deve ter pelo menos 10 caracteres.' }),
  brand: z.string().min(2, { message: 'A marca deve ter pelo menos 2 caracteres.' }),
  model: z.string().min(2, { message: 'O modelo deve ter pelo menos 2 caracteres.' }),
  mainFeature: z.string().min(5, { message: 'A característica principal deve ter pelo menos 5 caracteres.' }),
  sizeOrColor: z.string().min(2, { message: 'Tamanho ou cor deve ter pelo menos 2 caracteres.' }),
});

export type SeoFormValues = z.infer<typeof seoFormSchema>;
