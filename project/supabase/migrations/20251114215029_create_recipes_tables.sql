/*
  # Create recipes and recipe generations tables

  1. New Tables
    - `recipes`
      - `id` (uuid, primary key)
      - `title` (text, recipe name)
      - `ingredients` (jsonb, array of ingredients)
      - `instructions` (text[], array of cooking steps)
      - `cuisine` (text, cuisine type)
      - `difficulty` (text, easy/medium/hard)
      - `prep_time` (integer, minutes)
      - `cook_time` (integer, minutes)
      - `servings` (integer)
      - `nutrition` (jsonb, nutritional information)
      - `created_at` (timestamp)

    - `recipe_generations`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `generated_recipe` (jsonb, full recipe object)
      - `source_ingredients` (text[], array of selected food items)
      - `liked` (boolean, user favorited)
      - `created_at` (timestamp)

    - `user_favorites`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `recipe_id` (uuid, references recipes)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Users can only read recipes
    - Users can only view/manage their own generations and favorites
*/

CREATE TABLE IF NOT EXISTS recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  ingredients jsonb NOT NULL DEFAULT '[]'::jsonb,
  instructions text[] NOT NULL DEFAULT ARRAY[]::text[],
  cuisine text NOT NULL,
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  prep_time integer NOT NULL DEFAULT 0,
  cook_time integer NOT NULL DEFAULT 0,
  servings integer NOT NULL DEFAULT 4,
  nutrition jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS recipe_generations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  generated_recipe jsonb NOT NULL,
  source_ingredients text[] NOT NULL DEFAULT ARRAY[]::text[],
  liked boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recipe_id uuid NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, recipe_id)
);

ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipe_generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Recipes are readable by everyone"
  ON recipes
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can view own recipe generations"
  ON recipe_generations
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create recipe generations"
  ON recipe_generations
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own recipe generations"
  ON recipe_generations
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own recipe generations"
  ON recipe_generations
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own favorites"
  ON user_favorites
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create favorites"
  ON user_favorites
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites"
  ON user_favorites
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_recipe_generations_user_id ON recipe_generations(user_id);
CREATE INDEX idx_recipe_generations_created_at ON recipe_generations(created_at DESC);
CREATE INDEX idx_user_favorites_user_id ON user_favorites(user_id);
