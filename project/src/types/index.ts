export interface FoodPhoto {
  id: string;
  url: string;
  title: string;
  category: string;
  cuisine: string;
  tags: string[];
}

export interface FilterOptions {
  category: string;
  cuisine: string;
  searchQuery: string;
}
