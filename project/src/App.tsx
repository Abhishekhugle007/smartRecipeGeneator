import { useState, useEffect } from 'react';
import { History } from 'lucide-react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { FoodCard } from './components/FoodCard';
import { SelectionPanel } from './components/SelectionPanel';
import { EmptyState } from './components/EmptyState';
import { RecipeResult } from './components/RecipeResult';
import { HistoryPanel } from './components/HistoryPanel';
import { RecipeHistory } from './components/RecipeHistory';
import { LoadingState } from './components/LoadingState';
import { useRecipeGenerator } from './hooks/useRecipeGenerator';
import { useRecipeHistory } from './hooks/useRecipeHistory';
import { generateRecipe, GeneratedRecipe, supabase } from './services/recipeApi';

function App() {
  const {
    filteredPhotos,
    selectedPhotos,
    selectedPhotoIds,
    filters,
    setFilters,
    togglePhotoSelection,
    removePhoto,
    clearSelection,
  } = useRecipeGenerator();

  const [currentRecipe, setCurrentRecipe] = useState<GeneratedRecipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  const {
    history,
    isLoading: historyLoading,
    handleToggleFavorite,
    handleDeleteRecipe,
  } = useRecipeHistory(userId);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserId(session?.user?.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUserId(session?.user?.id);
      }
    );

    return () => subscription?.unsubscribe();
  }, []);

  const handleGenerateRecipe = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const recipe = await generateRecipe(
        selectedPhotos.map((p) => p.title),
        userId
      );
      setCurrentRecipe(recipe);
    } catch (err) {
      setError('Failed to generate recipe. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToSelection = () => {
    setCurrentRecipe(null);
  };

  const handleSaveRecipe = () => {
    console.log('Recipe saved to favorites');
  };

  if (currentRecipe) {
    return (
      <RecipeResult
        recipe={currentRecipe}
        onBack={handleBackToSelection}
        onSave={handleSaveRecipe}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-end">
        <button
          onClick={() => setIsHistoryOpen(true)}
          className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-gray-700"
        >
          <History className="w-5 h-5" />
          History
        </button>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
        <div className="space-y-6">
          <SearchBar
            value={filters.searchQuery}
            onChange={(value) => setFilters({ ...filters, searchQuery: value })}
          />

          <FilterBar
            category={filters.category}
            cuisine={filters.cuisine}
            onCategoryChange={(value) => setFilters({ ...filters, category: value })}
            onCuisineChange={(value) => setFilters({ ...filters, cuisine: value })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPhotos.length === 0 ? (
              <EmptyState />
            ) : (
              filteredPhotos.map((photo) => (
                <FoodCard
                  key={photo.id}
                  photo={photo}
                  isSelected={selectedPhotoIds.has(photo.id)}
                  onToggle={() => togglePhotoSelection(photo.id)}
                />
              ))
            )}
          </div>
        </div>

        {error && (
          <div className="fixed bottom-40 left-1/2 transform -translate-x-1/2 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-lg">
            {error}
          </div>
        )}
      </main>

      <SelectionPanel
        selectedPhotos={selectedPhotos}
        onRemove={removePhoto}
        onGenerate={handleGenerateRecipe}
        onClear={clearSelection}
      />

      <HistoryPanel isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)}>
        <RecipeHistory
          recipes={history.map((h) => ({
            ...h,
            onDelete: handleDeleteRecipe,
            onToggleFavorite: handleToggleFavorite,
            onClick: () => console.log('View recipe:', h.id),
          }))}
          isLoading={historyLoading}
        />
      </HistoryPanel>

      {isLoading && <LoadingState />}
    </div>
  );
}

export default App;
