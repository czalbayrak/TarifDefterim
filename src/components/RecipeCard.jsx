import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";

function RecipeCard({ recipe }) {
  const link = `/recipe/${recipe.idMeal}`;

  return (
    <article className="card">
      <Link to={link} className="card-image">
        {recipe.strMealThumb ? (
          <img src={recipe.strMealThumb} alt={recipe.strMeal} />
        ) : (
          <div className="no-image">My recipe</div>
        )}
      </Link>

      <FavoriteButton id={recipe.idMeal} />

      <div className="card-body">
        {recipe.strCategory && <span className="category">{recipe.strCategory}</span>}
        <Link to={link} className="card-title">
          <h3>{recipe.strMeal}</h3>
        </Link>
        {recipe.time && (
          <span className="card-meta">{recipe.time} min · {recipe.servings} servings</span>
        )}
        {recipe.strArea && <span className="card-meta">{recipe.strArea} cuisine</span>}
      </div>
    </article>
  );
}

export default RecipeCard;