import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface GeneratedRecipe {
  title: string;
  cuisine: string;
  difficulty: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  ingredients: Array<{ item: string; amount: string; unit: string }>;
  instructions: string[];
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  tips: string[];
}

export async function generateRecipe(
  selectedDishes: string[],
  userId?: string
): Promise<GeneratedRecipe> {
  try {
    const response = await fetch(
      `${supabaseUrl}/functions/v1/generate-recipe`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify({
          selectedDishes,
          userId,
        }),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to generate recipe');
    }

    const data = await response.json();
    return data.recipe;
  } catch (error) {
    console.error('Error generating recipe:', error);
    throw error;
  }
}

export async function getRecipeHistory(userId: string) {
  try {
    const { data, error } = await supabase
      .from('recipe_generations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching recipe history:', error);
    return [];
  }
}

export async function toggleRecipeLike(recipeId: string, liked: boolean) {
  try {
    const { error } = await supabase
      .from('recipe_generations')
      .update({ liked })
      .eq('id', recipeId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating recipe:', error);
  }
}

export async function deleteRecipeGeneration(recipeId: string) {
  try {
    const { error } = await supabase
      .from('recipe_generations')
      .delete()
      .eq('id', recipeId);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting recipe:', error);
  }
}
