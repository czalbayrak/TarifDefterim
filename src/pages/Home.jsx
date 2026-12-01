import { useState, useEffect } from "react";
import { getPopularRecipes } from "../api";
import RecipeCard from "../components/RecipeCard";
import { data } from "react-router-dom";

function Home() {
    const [recipes, setRecipes] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getPopularRecipes().then((data) =>{
            setRecipes(data);
            setLoading(false);
        });

    },[]);

    return (
        <div className="container">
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
      </div>
    );
}

export default Home;