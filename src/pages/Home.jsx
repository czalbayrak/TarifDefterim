import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPopularRecipes, getRecipeOfTheDay } from "../api";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [recipeOfDay, setRecipeOfDay] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRecipeOfTheDay().then((recipe) => setRecipeOfDay(recipe));

    getPopularRecipes().then((data) => {
      setRecipes(data);
      setLoading(false);
    });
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
          <p>Loading recipes...</p>
        ) : (
          <div className="grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;