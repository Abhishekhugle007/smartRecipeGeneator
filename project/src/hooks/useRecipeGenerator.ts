import { useState, useMemo } from 'react';
import { FoodPhoto, FilterOptions } from '../types';
import { foodPhotos } from '../data/foodPhotos';

export function useRecipeGenerator() {
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<FilterOptions>({
    category: 'All',
    cuisine: 'All',
    searchQuery: ''
  });

  const filteredPhotos = useMemo(() => {
    return foodPhotos.filter((photo) => {
      const matchesCategory = filters.category === 'All' || photo.category === filters.category;
      const matchesCuisine = filters.cuisine === 'All' || photo.cuisine === filters.cuisine;
      const matchesSearch = filters.searchQuery === '' ||
        photo.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        photo.tags.some(tag => tag.toLowerCase().includes(filters.searchQuery.toLowerCase())) ||
        photo.cuisine.toLowerCase().includes(filters.searchQuery.toLowerCase());

      return matchesCategory && matchesCuisine && matchesSearch;
    });
  }, [filters]);

  const selectedPhotos = useMemo(() => {
    return foodPhotos.filter((photo) => selectedPhotoIds.has(photo.id));
  }, [selectedPhotoIds]);

  const togglePhotoSelection = (id: string) => {
    setSelectedPhotoIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const removePhoto = (id: string) => {
    setSelectedPhotoIds((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const clearSelection = () => {
    setSelectedPhotoIds(new Set());
  };

  const generateRecipe = () => {
    console.log('Generating recipe for:', selectedPhotos);
    alert(`Recipe generation would be triggered for ${selectedPhotos.length} selected dishes. Ready to connect with AI/backend API!`);
  };

  return {
    filteredPhotos,
    selectedPhotos,
    selectedPhotoIds,
    filters,
    setFilters,
    togglePhotoSelection,
    removePhoto,
    clearSelection,
    generateRecipe
  };
}
