import { Link } from "react-router-dom";

function RecipeCard({ recipe }){
    const link = `/recipe/${recipe.idMeal}`;

    return (
        <article className="card">
            <Link to={link} className="card-image">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
            </Link>
            <div className="card-body">
                <span className="category">{recipe.strCategory}</span>
                <Link to={link} className="card-title">
                  <h3>{recipe.strMeal}</h3>
                </Link>  
                <span className="card-meta">{recipe.strArea} cuisine </span>
            </div>
        </article>
    );
}

export default RecipeCard;