'use client';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { PlusCircle, Sparkles } from 'lucide-react';
import { Separator } from './ui/separator';

interface SuggestedUpsellsProps {
  suggestions: string[];
  isLoading: boolean;
  onAddSuggestion: (suggestionName: string) => void;
}

export default function SuggestedUpsells({ suggestions, isLoading, onAddSuggestion }: SuggestedUpsellsProps) {
  if (isLoading) {
    return (
      <div className="px-4 py-2">
        <div className="flex items-center gap-2 mb-2 text-muted-foreground">
          <Sparkles className="h-4 w-4 text-primary" />
          <h3 className="font-semibold">Just for you...</h3>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-3/4" />
        </div>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <div className="px-4 pb-4">
        <Separator className="my-4"/>
        <div className="flex items-center gap-2 mb-2 text-muted-foreground">
            <Sparkles className="h-5 w-5 text-primary" />
            <h3 className="text-md font-semibold text-foreground">You might also like...</h3>
        </div>
        <div className="space-y-2">
            {suggestions.map((suggestion, index) => (
            <div key={index} className="flex items-center justify-between p-2 rounded-md bg-primary/10">
                <p className="text-sm font-medium text-primary-foreground/90">{suggestion}</p>
                <Button size="sm" variant="ghost" className="text-primary-foreground hover:bg-primary/20" onClick={() => onAddSuggestion(suggestion)}>
                    <PlusCircle className="h-4 w-4 mr-1" /> Add
                </Button>
            </div>
            ))}
        </div>
    </div>
  );
}
