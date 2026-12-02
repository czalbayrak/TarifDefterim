import { useState, useEffect } from "react";
import { getRecipeById } from "../api";
import { useApp } from "../AppContext";
import RecipeCard from "../components/RecipeCard";
import Loading from "../components/Loading";
import EmptyState from "../components/EmptyState";

function Favourites() {
  const { favourites, myRecipes } = useApp();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const mine = myRecipes.filter((recipe) => favourites.includes(recipe.idMeal));
    const apiIds = favourites.filter((id) => !id.startsWith("user-"));

    Promise.all(apiIds.map((id) => getRecipeById(id)))
      .then((results) => {
        setRecipes([...mine, ...results.filter((recipe) => recipe !== null)]);
        setError(false);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [favourites, myRecipes]);

  return (
    <div className="container">
      <div className="section-head">
        <h2>My Favourites</h2>
        <span>{favourites.length} recipes</span>
      </div>

      {loading ? (
        <Loading text="Loading favourites..." />
      ) : error ? (
        <EmptyState
          title="Something went wrong"
          message="We couldn't load your favourites. Please check your internet connection."
        />
      ) : recipes.length === 0 ? (
        <EmptyState
          title="No favourites yet"
          message="Tap the heart on a recipe you like and it will appear here."
          linkText="Browse recipes"
          linkTo="/"
        />
      ) : (
        <div className="grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourites;