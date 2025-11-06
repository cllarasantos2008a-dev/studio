import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
}

export function ScoreBadge({ score }: ScoreBadgeProps) {
  const getScoreClasses = (score: number) => {
    if (score >= 80) {
      return 'border-green-500 text-green-600 dark:border-green-400 dark:text-green-400';
    }
    if (score >= 50) {
      return 'border-accent text-amber-600 dark:border-accent dark:text-accent';
    }
    return 'border-destructive text-destructive';
  };

  return (
    <div
      className={cn(
        'flex items-center justify-center h-12 w-12 rounded-full border-2 font-bold text-lg shrink-0 bg-card',
        getScoreClasses(score)
      )}
      aria-label={`SEO Score: ${score} de 100`}
    >
      {score}
    </div>
  );
}
