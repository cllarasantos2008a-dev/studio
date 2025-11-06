import { TitleOptimizer } from '@/components/title-optimizer';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight font-headline">
          March 25 SEO Optimizer
        </h1>
        <p className="text-lg text-muted-foreground mt-3 max-w-2xl mx-auto">
          Crie e analise títulos otimizados para SEO para seus produtos da Shopee, destacando benefícios e seguindo as melhores práticas.
        </p>
      </header>
      <TitleOptimizer />
    </main>
  );
}
