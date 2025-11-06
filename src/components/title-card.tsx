'use client';

import { useState } from 'react';
import { ClipboardCopy, Check } from 'lucide-react';
import { type OptimizedTitleResult } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { AnalysisAccordion } from './analysis-accordion';

interface TitleCardProps {
  result: OptimizedTitleResult;
}

export function TitleCard({ result }: TitleCardProps) {
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(result.title);
    setIsCopied(true);
    toast({
      title: 'Copiado!',
      description: 'O título foi copiado para a área de transferência.',
    });
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <Card className="transition-all hover:shadow-lg">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <CardTitle className="text-lg font-medium leading-snug">{result.title}</CardTitle>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCopy}
          aria-label="Copiar título"
          className="text-muted-foreground hover:text-primary shrink-0"
        >
          {isCopied ? <Check className="h-5 w-5 text-green-500" /> : <ClipboardCopy className="h-5 w-5" />}
        </Button>
      </CardHeader>
      <CardContent>
        <AnalysisAccordion analysis={result.analysis} />
      </CardContent>
    </Card>
  );
}
