import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPopularRecipes, getRecipeOfTheDay } from "../api";
import { useApp } from "../AppContext";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import Loading from "../components/Loading";
import EmptyState from "../components/EmptyState";

function Home() {
  const { myRecipes } = useApp();
  const [recipes, setRecipes] = useState([]);
  const [recipeOfDay, setRecipeOfDay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getRecipeOfTheDay()
      .then((recipe) => setRecipeOfDay(recipe))
      .catch(() => setRecipeOfDay(null));

    getPopularRecipes()
      .then((data) => setRecipes(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <h1>What should I cook today?</h1>
            <p>
              Search hundreds of recipes by dish name or by the ingredients in
              your fridge, save your favourites and add your own recipes.
            </p>

            {recipeOfDay && (
              <>
                <p>
                  <strong>Recipe of the day:</strong> {recipeOfDay.strMeal}
                </p>
                <div className="hero-buttons">
                  <Link to={`/recipe/${recipeOfDay.idMeal}`} className="btn">
                    See today's recipe
                  </Link>
                  <Link to="/add" className="btn btn-ghost">
                    Add your recipe
                  </Link>
                </div>
              </>
            )}
          </div>

          {recipeOfDay && (
            <img className="plate" src={recipeOfDay.strMealThumb} alt={recipeOfDay.strMeal} />
          )}
        </div>
      </section>

      <div className="tools-wrap">
        <div className="tools">
          <SearchBar />
          <CategoryFilter />
        </div>
      </div>

      <section className="container">
        <div className="section-head">
          <h2>Popular recipes</h2>
          <span>{recipes.length} recipes</span>
        </div>

        {loading ? (
          <Loading text="Loading recipes..." />
        ) : error ? (
          <EmptyState
            title="Something went wrong"
            message="We couldn't load the recipes. Please check your internet connection and try again."
          />
        ) : (
          <div className="grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))}
          </div>
        )}
      </section>

      {myRecipes.length > 0 && (
        <section className="container">
          <div className="section-head">
            <h2>My recipes</h2>
            <span>{myRecipes.length} recipes</span>
          </div>
          <div className="grid">
            {myRecipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default Home;