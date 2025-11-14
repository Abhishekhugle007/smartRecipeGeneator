import { useState, useEffect } from 'react';
import { getRecipeHistory, toggleRecipeLike, deleteRecipeGeneration } from '../services/recipeApi';

export interface HistoryItem {
  id: string;
  title: string;
  sourceIngredients: string[];
  createdAt: string;
  isFavorited: boolean;
}

export function useRecipeHistory(userId: string | undefined) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchHistory = async () => {
    if (!userId) return;
    setIsLoading(true);
    try {
      const data = await getRecipeHistory(userId);
      const formatted = data.map((item: any) => ({
        id: item.id,
        title: item.generated_recipe?.title || 'Untitled Recipe',
        sourceIngredients: item.source_ingredients || [],
        createdAt: new Date(item.created_at).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        isFavorited: item.liked || false,
      }));
      setHistory(formatted);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [userId]);

  const handleToggleFavorite = async (recipeId: string) => {
    const item = history.find((h) => h.id === recipeId);
    if (item) {
      await toggleRecipeLike(recipeId, !item.isFavorited);
      setHistory((prev) =>
        prev.map((h) =>
          h.id === recipeId ? { ...h, isFavorited: !h.isFavorited } : h
        )
      );
    }
  };

  const handleDeleteRecipe = async (recipeId: string) => {
    await deleteRecipeGeneration(recipeId);
    setHistory((prev) => prev.filter((h) => h.id !== recipeId));
  };

  const handleRefresh = () => {
    fetchHistory();
  };

  return {
    history,
    isLoading,
    handleToggleFavorite,
    handleDeleteRecipe,
    handleRefresh,
  };
}
