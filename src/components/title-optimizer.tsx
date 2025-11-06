'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Sparkles } from 'lucide-react';

import { seoFormSchema, type SeoFormValues } from '@/lib/schema';
import { generateAndAnalyzeTitles, type OptimizedTitleResult } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { TitleCard } from '@/components/title-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const initialValues: SeoFormValues = {
  productName: '25 de março',
  keywords: '25, Março, ofertas',
  keyBenefit: 'Ofertas imperdíveis para festas, decoração e artesanato com os melhores preços.',
  brand: 'SuaMarca',
  model: 'ProdutoX',
  mainFeature: 'Kit Festa Completo',
  sizeOrColor: 'Diversas',
};

export function TitleOptimizer() {
  const [results, setResults] = useState<OptimizedTitleResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<SeoFormValues>({
    resolver: zodResolver(seoFormSchema),
    defaultValues: initialValues,
  });

  const onSubmit = async (values: SeoFormValues) => {
    setIsLoading(true);
    setResults([]);

    const response = await generateAndAnalyzeTitles(values);

    if (response.success && response.results) {
      setResults(response.results);
    } else {
      toast({
        variant: 'destructive',
        title: 'Erro na Geração',
        description: response.error || 'Não foi possível gerar os títulos. Tente novamente.',
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
      <Card className="sticky top-8">
        <CardHeader>
          <CardTitle className="font-headline">Detalhes do Produto</CardTitle>
          <CardDescription>
            Preencha os campos abaixo para gerar títulos otimizados para a Shopee.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="productName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome do Produto</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: 25 de março" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="keyBenefit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Benefício Principal</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Ex: Ofertas imperdíveis para festas e artesanato" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Palavras-chave (separadas por vírgula)</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: 25, Março, ofertas" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField control={form.control} name="brand" render={({ field }) => (<FormItem><FormLabel>Marca</FormLabel><FormControl><Input placeholder="SuaMarca" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="model" render={({ field }) => (<FormItem><FormLabel>Modelo</FormLabel><FormControl><Input placeholder="ProdutoX" {...field} /></FormControl><FormMessage /></FormItem>)} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField control={form.control} name="mainFeature" render={({ field }) => (<FormItem><FormLabel>Característica Principal</FormLabel><FormControl><Input placeholder="Kit Festa" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="sizeOrColor" render={({ field }) => (<FormItem><FormLabel>Tamanho/Cor</FormLabel><FormControl><Input placeholder="Diversas" {...field} /></FormControl><FormMessage /></FormItem>)} />
              </div>
              <Button type="submit" className="w-full !mt-6" disabled={isLoading}>
                <Sparkles className="mr-2" />
                {isLoading ? 'Gerando Títulos...' : 'Gerar Títulos com IA'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-primary font-headline">Títulos Sugeridos</h2>
        {isLoading && (
          Array.from({ length: 5 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))
        )}
        {!isLoading && results.length === 0 && (
          <div className="text-center text-muted-foreground border-2 border-dashed rounded-lg p-12">
            <Sparkles className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <p className="mt-4">Os títulos gerados pela IA aparecerão aqui.</p>
          </div>
        )}
        {results.map((result, index) => (
          <TitleCard key={index} result={result} />
        ))}
      </div>
    </div>
  );
}
