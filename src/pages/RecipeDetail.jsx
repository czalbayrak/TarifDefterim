import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getRecipeById, getIngredients, getSteps } from "../api";
import { useApp } from "../AppContext";
import FavoriteButton from "../components/FavoriteButton";
import Loading from "../components/Loading";
import EmptyState from "../components/EmptyState";

function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { myRecipes, deleteRecipe } = useApp();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const isMine = id.startsWith("user-");

  useEffect(() => {
    if (isMine) {
      setRecipe(myRecipes.find((r) => r.idMeal === id) || null);
      setLoading(false);
    } else {
      setLoading(true);
      setError(false);
      getRecipeById(id)
        .then((data) => setRecipe(data))
        .catch(() => setError(true))
        .finally(() => setLoading(false));
    }
  }, [id, isMine, myRecipes]);

  function handleDelete() {
    navigate("/");
    deleteRecipe(id);
  }

  if (loading) {
    return (
      <div className="container">
        <Loading text="Loading recipe..." />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="container">
        <EmptyState
          title={error ? "Something went wrong" : "Recipe not found"}
          message={
            error
              ? "We couldn't load this recipe. Please check your internet connection."
              : "This recipe doesn't exist or was deleted."
          }
          linkText="Back to home"
          linkTo="/"
        />
      </div>
    );
  }

  const ingredients = isMine ? recipe.ingredients : getIngredients(recipe);
  const steps = isMine ? recipe.steps : getSteps(recipe);

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to recipes</Link>

      <div className="detail">
        {recipe.strMealThumb ? (
          <img className="detail-image" src={recipe.strMealThumb} alt={recipe.strMeal} />
        ) : (
          <div className="no-image detail-image">My recipe</div>
        )}
        <div>
          <span className="category">{recipe.strCategory}</span>
          <h1>{recipe.strMeal}</h1>
          <p className="muted">
            {isMine
              ? `${recipe.time} minutes · ${recipe.servings} servings`
              : `${recipe.strArea} cuisine`}
          </p>
          <div className="detail-actions">
            <FavoriteButton id={recipe.idMeal} big />
            {isMine && (
              <button className="btn btn-light" onClick={handleDelete}>
                Delete this recipe
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="detail-columns">
        <div>
          <h2>Ingredients</h2>
          <ul className="ingredients">
            {ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Instructions</h2>
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;