import { Clock, Heart, Trash2 } from 'lucide-react';

interface HistoryRecipe {
  id: string;
  title: string;
  sourceIngredients: string[];
  createdAt: string;
  isFavorited: boolean;
  onDelete?: (id: string) => void;
  onToggleFavorite?: (id: string) => void;
  onClick?: (id: string) => void;
}

interface RecipeHistoryProps {
  recipes: HistoryRecipe[];
  isLoading: boolean;
}

export function RecipeHistory({ recipes, isLoading }: RecipeHistoryProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-gray-200 rounded-lg h-24 shimmer" />
        ))}
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
        <p className="text-gray-600">No recipe history yet. Generate your first recipe!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {recipes.map((recipe) => (
        <div
          key={recipe.id}
          onClick={() => recipe.onClick?.(recipe.id)}
          className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-grow">
              <h3 className="font-semibold text-gray-900 mb-2">{recipe.title}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Clock className="w-4 h-4" />
                {recipe.createdAt}
              </div>
              <div className="flex flex-wrap gap-1">
                {recipe.sourceIngredients.map((ingredient, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  recipe.onToggleFavorite?.(recipe.id);
                }}
                className={`p-2 rounded-lg transition-all ${
                  recipe.isFavorited
                    ? 'bg-red-100 text-red-600 hover:bg-red-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Heart className={`w-5 h-5 ${recipe.isFavorited ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  recipe.onDelete?.(recipe.id);
                }}
                className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600 transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
