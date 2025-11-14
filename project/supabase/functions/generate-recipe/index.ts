import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface RecipeRequest {
  selectedDishes: string[];
  userId: string;
}

interface Recipe {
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

function generateRecipeLogic(dishes: string[]): Recipe {
  const recipeMap: Record<string, Recipe> = {
    "Fresh Caprese Salad": {
      title: "Fresh Caprese Salad",
      cuisine: "Italian",
      difficulty: "easy",
      prep_time: 10,
      cook_time: 0,
      servings: 4,
      ingredients: [
        { item: "Tomatoes", amount: "4", unit: "large" },
        { item: "Fresh mozzarella", amount: "250", unit: "g" },
        { item: "Fresh basil", amount: "1", unit: "bunch" },
        { item: "Olive oil", amount: "4", unit: "tbsp" },
        { item: "Balsamic vinegar", amount: "2", unit: "tbsp" },
        { item: "Sea salt", amount: "to taste", unit: "" },
        { item: "Black pepper", amount: "to taste", unit: "" },
      ],
      instructions: [
        "Slice tomatoes and mozzarella into 1/4 inch rounds",
        "Arrange alternating slices of tomato and mozzarella on plates",
        "Top with fresh basil leaves",
        "Drizzle with olive oil and balsamic vinegar",
        "Season with sea salt and black pepper",
        "Serve immediately at room temperature",
      ],
      nutrition: {
        calories: 280,
        protein: "15g",
        carbs: "8g",
        fat: "22g",
      },
      tips: [
        "Use the ripest tomatoes available",
        "Fresh mozzarella makes a big difference in flavor",
        "Prepare just before serving to prevent wilting",
      ],
    },
    "Grilled Salmon": {
      title: "Perfectly Grilled Salmon",
      cuisine: "Mediterranean",
      difficulty: "medium",
      prep_time: 15,
      cook_time: 12,
      servings: 4,
      ingredients: [
        { item: "Salmon fillets", amount: "4", unit: "6 oz each" },
        { item: "Olive oil", amount: "3", unit: "tbsp" },
        { item: "Lemon juice", amount: "2", unit: "tbsp" },
        { item: "Garlic", amount: "3", unit: "cloves" },
        { item: "Dill", amount: "2", unit: "tbsp" },
        { item: "Sea salt", amount: "to taste", unit: "" },
        { item: "Black pepper", amount: "to taste", unit: "" },
      ],
      instructions: [
        "Preheat grill to 400°F",
        "Combine olive oil, lemon juice, minced garlic, and dill",
        "Brush salmon with marinade",
        "Grill skin-side down for 10-12 minutes",
        "Season with salt and pepper",
        "Serve with lemon wedges",
      ],
      nutrition: {
        calories: 380,
        protein: "42g",
        carbs: "2g",
        fat: "22g",
      },
      tips: [
        "Don't flip the salmon - let the heat work",
        "Oil the grates well to prevent sticking",
        "Use a fish spatula for easier handling",
      ],
    },
    "Pasta Carbonara": {
      title: "Authentic Pasta Carbonara",
      cuisine: "Italian",
      difficulty: "medium",
      prep_time: 10,
      cook_time: 20,
      servings: 4,
      ingredients: [
        { item: "Spaghetti", amount: "1", unit: "lb" },
        { item: "Pancetta", amount: "6", unit: "oz" },
        { item: "Large eggs", amount: "4", unit: "" },
        { item: "Pecorino Romano", amount: "1.5", unit: "cup" },
        { item: "Black pepper", amount: "1", unit: "tbsp" },
        { item: "Sea salt", amount: "for pasta", unit: "" },
      ],
      instructions: [
        "Cook pasta in salted boiling water",
        "Meanwhile, cut pancetta into small cubes and fry until crispy",
        "Whisk eggs and grated cheese in a bowl",
        "Drain pasta, reserving 1 cup pasta water",
        "Toss hot pasta with pancetta and fat",
        "Remove from heat and quickly add egg mixture",
        "Toss constantly, adding pasta water if needed",
        "Season generously with black pepper",
      ],
      nutrition: {
        calories: 520,
        protein: "28g",
        carbs: "58g",
        fat: "18g",
      },
      tips: [
        "The residual heat cooks the eggs - don't return to heat",
        "Reserve pasta water for proper consistency",
        "Use room temperature eggs for best results",
      ],
    },
  };

  const selectedRecipes = dishes
    .map((dish) => recipeMap[dish])
    .filter((r): r is Recipe => r !== undefined);

  if (selectedRecipes.length === 0) {
    return {
      title: "Fusion Dish",
      cuisine: "International",
      difficulty: "medium",
      prep_time: 30,
      cook_time: 30,
      servings: 4,
      ingredients: [
        { item: "Fresh vegetables", amount: "2", unit: "cups" },
        { item: "Protein of choice", amount: "1.5", unit: "lbs" },
        { item: "Olive oil", amount: "3", unit: "tbsp" },
      ],
      instructions: [
        "Prepare all ingredients",
        "Heat olive oil in a large pan",
        "Cook protein until done",
        "Add vegetables and cook until tender",
        "Season to taste and serve",
      ],
      nutrition: {
        calories: 350,
        protein: "30g",
        carbs: "25g",
        fat: "15g",
      },
      tips: ["Customize based on your preferences"],
    };
  }

  const first = selectedRecipes[0];
  return {
    ...first,
    title: `${first.title} Inspired Fusion`,
    ingredients: selectedRecipes.flatMap((r) => r.ingredients),
    instructions: selectedRecipes.flatMap((r) => r.instructions),
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { selectedDishes, userId }: RecipeRequest = await req.json();

    if (!selectedDishes || !Array.isArray(selectedDishes) || selectedDishes.length === 0) {
      return new Response(
        JSON.stringify({ error: "Selected dishes array is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const generatedRecipe = generateRecipeLogic(selectedDishes);

    if (userId) {
      const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
      const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

      const supabase = createClient(supabaseUrl, supabaseServiceKey);

      const { error: insertError } = await supabase
        .from("recipe_generations")
        .insert({
          user_id: userId,
          generated_recipe: generatedRecipe,
          source_ingredients: selectedDishes,
          liked: false,
        });

      if (insertError) {
        console.error("Database error:", insertError);
      }
    }

    return new Response(JSON.stringify({ recipe: generatedRecipe }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "An error occurred",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});