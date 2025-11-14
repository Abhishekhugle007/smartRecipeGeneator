import { ChefHat } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Smart Recipe Generator</h1>
            <p className="text-sm text-gray-600">Select photos to generate personalized recipes</p>
          </div>
        </div>
      </div>
    </header>
  );
}
