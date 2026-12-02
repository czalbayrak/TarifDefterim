import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchRecipes, searchByIngredient, getRecipesByCategory } from "../api";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

function SearchResults() {
  const [searchParams] = useSearchParams();
  const text = searchParams.get("q") || "";
  const type = searchParams.get("type") || "name";
  const category = searchParams.get("category") || "";

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    let request;
    if (category) {
      request = getRecipesByCategory(category);
    } else if (type === "ingredient") {
      request = searchByIngredient(text);
    } else {
      request = searchRecipes(text);
    }

    request.then((data) => {
      setRecipes(data);
      setLoading(false);
    });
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
        <p>Loading recipes...</p>
      ) : recipes.length === 0 ? (
        <div className="empty">
          <h3>No recipes found</h3>
          <p>Try another word, search by ingredient or choose a category.</p>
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

export default SearchResults;