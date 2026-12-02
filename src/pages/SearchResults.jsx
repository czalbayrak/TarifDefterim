import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchRecipes, searchByIngredient, getRecipesByCategory } from "../api";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import Loading from "../components/Loading";
import EmptyState from "../components/EmptyState";

function SearchResults() {
  const [searchParams] = useSearchParams();
  const text = searchParams.get("q") || "";
  const type = searchParams.get("type") || "name";
  const category = searchParams.get("category") || "";

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    let request;
    if (category) {
      request = getRecipesByCategory(category);
    } else if (type === "ingredient") {
      request = searchByIngredient(text);
    } else {
      request = searchRecipes(text);
    }

    request
      .then((data) => setRecipes(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [text, type, category]);

  const title = category ? category : `Results for "${text}"`;

  return (
    <div className="container">
      <div className="tools" style={{ marginTop: 0, marginBottom: 28 }}>
        <SearchBar key={text + type} initialText={text} initialType={type} />
        <CategoryFilter active={category} />
      </div>

      <div className="section-head">
        <h2>{title}</h2>
        <span>{recipes.length} recipes</span>
      </div>

      {loading ? (
        <Loading text="Searching recipes..." />
      ) : error ? (
        <EmptyState
          title="Something went wrong"
          message="We couldn't load the recipes. Please check your internet connection and try again."
        />
      ) : recipes.length === 0 ? (
        <EmptyState
          title="No recipes found"
          message="Try another word, search by ingredient or choose a category."
          linkText="Back to home"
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

export default SearchResults;