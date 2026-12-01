const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export async function searchRecipes(name) {
    const res = await fetch(`${BASE_URL}/search.php?s=${name}`);
    const data = await res.json();
    return data.meals || [];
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
    "Carrot Cake",
  ];
  
  export async function getPopularRecipes() {
    const results= await Promise.all(
        POPULAR_MEALS.map((name)=> searchRecipes(name))
    );
    return results
    .map((meals) => meals[0])
    .filter((meal) !== undefined);
    
  }