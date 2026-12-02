import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getRecipeById } from "../api";
import { useApp } from "../AppContext";
import RecipeCard from "../components/RecipeCard";

function Favourites() {
  const { favourites, myRecipes } = useApp();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mine = myRecipes.filter((recipe) => favourites.includes(recipe.idMeal));
    const apiIds = favourites.filter((id) => !id.startsWith("user-"));

    Promise.all(apiIds.map((id) => getRecipeById(id))).then((results) => {
      setRecipes([...mine, ...results.filter((recipe) => recipe !== null)]);
      setLoading(false);
    });
  }, [favourites, myRecipes]);

  return (
    <div className="container">
      <div className="section-head">
        <h2>My Favourites</h2>
        <span>{favourites.length} recipes</span>
      </div>

      {loading ? (
        <p>Loading favourites...</p>
      ) : recipes.length === 0 ? (
        <div className="empty">
          <h3>No favourites yet</h3>
          <p>Tap the heart on a recipe you like and it will appear here.</p>
          <Link to="/" className="btn">Browse recipes</Link>
        </div>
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