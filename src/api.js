const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export async function searchRecipes(name) {
  const res = await fetch(`${BASE_URL}/search.php?s=${name}`);
  const data = await res.json();
  return data.meals || [];
}

export async function getRecipeById(id) {
  const res = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  const data = await res.json();
  return data.meals ? data.meals[0] : null;
}

const POPULAR_MEALS = [
  "Spaghetti Bolognese",
  "Lasagne",
  "Pancakes",
  "Beef Wellington",
  "Teriyaki Chicken Casserole",
  "Big Mac",
  "Chocolate Gateau",
  "Shakshuka",
  "Fish pie",
  "Kumpir",
  "Mercimek Corbasi",
  "Chicken Alfredo Primavera",
];

export async function getPopularRecipes() {
  const results = await Promise.all(
    POPULAR_MEALS.map((name) => searchRecipes(name))
  );
  return results
    .map((meals) => meals[0])
    .filter((meal) => meal !== undefined);
}

export function getIngredients(recipe) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      list.push(`${measure ? measure.trim() : ""} ${ingredient.trim()}`.trim());
    }
  }
  return list;
}

export function getSteps(recipe) {
  return recipe.strInstructions
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== "" && !/^step \d+$/i.test(line));
}