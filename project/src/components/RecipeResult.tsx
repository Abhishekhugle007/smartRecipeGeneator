import { Clock, Users, Flame, ChefHat, AlertCircle, ArrowLeft, Heart } from 'lucide-react';
import { useState } from 'react';

interface Ingredient {
  item: string;
  amount: string;
  unit: string;
}

interface Recipe {
  title: string;
  cuisine: string;
  difficulty: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  ingredients: Ingredient[];
  instructions: string[];
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  tips: string[];
}

interface RecipeResultProps {
  recipe: Recipe;
  onBack: () => void;
  onSave?: () => void;
}

export function RecipeResult({ recipe, onBack, onSave }: RecipeResultProps) {
  const [isSaved, setIsSaved] = useState(false);
  const totalTime = recipe.prep_time + recipe.cook_time;

  const difficultyColors = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-6 border-b border-gray-200">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Selection
          </button>
          <button
            onClick={() => {
              setIsSaved(!isSaved);
              onSave?.();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
              isSaved
                ? 'bg-red-100 text-red-600 hover:bg-red-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved' : 'Save Recipe'}
          </button>
        </div>

        <div className="py-8 space-y-8">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{recipe.title}</h1>
                <p className="text-lg text-gray-600">{recipe.cuisine} Cuisine</p>
              </div>
              <span className={`px-4 py-2 rounded-full font-semibold text-sm capitalize ${difficultyColors[recipe.difficulty as keyof typeof difficultyColors]}`}>
                {recipe.difficulty}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-600 mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-semibold">PREP</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{recipe.prep_time}m</p>
              </div>

              <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-600 mb-1">
                  <Flame className="w-4 h-4" />
                  <span className="text-xs font-semibold">COOK</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{recipe.cook_time}m</p>
              </div>

              <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-600 mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-xs font-semibold">SERVINGS</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{recipe.servings}</p>
              </div>

              <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-600 mb-1">
                  <ChefHat className="w-4 h-4" />
                  <span className="text-xs font-semibold">TOTAL</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{totalTime}m</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
                <div className="space-y-3">
                  {recipe.ingredients.map((ingredient, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="w-5 h-5 rounded-full bg-emerald-500 flex-shrink-0" />
                      <div className="flex-grow">
                        <p className="text-gray-900 font-medium">{ingredient.item}</p>
                      </div>
                      <div className="text-gray-600 font-semibold text-right whitespace-nowrap">
                        {ingredient.amount} {ingredient.unit}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructions</h2>
                <div className="space-y-3">
                  {recipe.instructions.map((instruction, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-8 h-8 rounded-full bg-gradient-emerald text-white flex items-center justify-center flex-shrink-0 font-bold text-sm">
                          {idx + 1}
                        </div>
                        <p className="text-gray-700 pt-1">{instruction}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {recipe.tips && recipe.tips.length > 0 && (
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <div className="flex gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-blue-900 mb-2">Chef's Tips</h3>
                      <ul className="space-y-1">
                        {recipe.tips.map((tip, idx) => (
                          <li key={idx} className="text-sm text-blue-800">• {tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gradient-soft border border-gray-200 rounded-lg p-6 h-fit sticky top-20">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Nutrition (per serving)</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                  <span className="text-gray-700 font-medium">Calories</span>
                  <span className="text-2xl font-bold text-emerald-600">{recipe.nutrition.calories}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-700">Protein</span>
                  <span className="font-semibold text-gray-900">{recipe.nutrition.protein}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-700">Carbs</span>
                  <span className="font-semibold text-gray-900">{recipe.nutrition.carbs}</span>
                </div>
                <div className="flex items-center justify-between pt-3">
                  <span className="text-gray-700">Fat</span>
                  <span className="font-semibold text-gray-900">{recipe.nutrition.fat}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
