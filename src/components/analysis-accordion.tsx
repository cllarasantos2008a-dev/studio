'use client';

import { FileCheck2, Ruler, Star, Tags } from 'lucide-react';
import { type AnalyzeTitlePerformanceOutput } from '@/ai/flows/analyze-title-performance';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ScoreBadge } from './score-badge';

interface AnalysisAccordionProps {
  analysis: AnalyzeTitlePerformanceOutput;
}

const AnalysisItem = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
  <div className="flex items-start gap-4 p-3 rounded-md bg-background">
    <div className="text-primary mt-1">{icon}</div>
    <div>
      <h4 className="font-semibold text-primary">{title}</h4>
      <p className="text-sm text-foreground/80">{children}</p>
    </div>
  </div>
);

export function AnalysisAccordion({ analysis }: AnalysisAccordionProps) {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger className="hover:no-underline">
          <div className="flex items-center gap-4">
            <ScoreBadge score={analysis.seoScore} />
            <span className="font-semibold text-primary">Análise de SEO Completa</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pt-4 space-y-3">
          <AnalysisItem icon={<Star className="h-5 w-5" />} title="Análise Geral">
            {analysis.overallAnalysis}
          </AnalysisItem>
          <AnalysisItem icon={<Tags className="h-5 w-5" />} title="Relevância das Palavras-chave">
            {analysis.keywordRelevance}
          </AnalysisItem>
          <AnalysisItem icon={<Ruler className="h-5 w-5" />} title="Análise de Comprimento">
            {analysis.lengthAnalysis}
          </AnalysisItem>
          <AnalysisItem icon={<FileCheck2 className="h-5 w-5" />} title="Aderência à Estrutura">
            {analysis.structureAdherence}
          </AnalysisItem>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
