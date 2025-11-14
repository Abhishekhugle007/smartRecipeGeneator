import { ChefHat } from 'lucide-react';

export function LoadingState() {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 shadow-xl max-w-md text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-emerald p-4 rounded-full animate-pulse">
            <ChefHat className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Generating Your Recipe</h2>
        <p className="text-gray-600 mb-6">Creating a personalized recipe based on your selections...</p>

        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  );
}
