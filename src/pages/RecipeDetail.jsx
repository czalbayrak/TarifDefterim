import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getRecipeById, getIngredients, getSteps } from "../api";
import FavoriteButton from "../components/FavoriteButton";

function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getRecipeById(id).then((data) => {
      setRecipe(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <p className="container">Loading recipe...</p>;
  if (!recipe) return <p className="container">Recipe not found.</p>;

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to recipes</Link>

      <div className="detail">
        <img className="detail-image" src={recipe.strMealThumb} alt={recipe.strMeal} />
        <div>
          <span className="category">{recipe.strCategory}</span>
          <h1>{recipe.strMeal}</h1>
          <p className="muted">{recipe.strArea} cuisine</p>
          <div className="detail-actions">
            <FavoriteButton id={recipe.idMeal} big />
          </div>
        </div>
      </div>

      <div className="detail-columns">
        <div>
          <h2>Ingredients</h2>
          <ul className="ingredients">
            {getIngredients(recipe).map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Instructions</h2>
          <ol className="steps">
            {getSteps(recipe).map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;