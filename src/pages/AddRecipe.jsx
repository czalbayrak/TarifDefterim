import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext";
import RecipeForm from "../components/RecipeForm";

function AddRecipe() {
  const { addRecipe } = useApp();
  const navigate = useNavigate();

  function handleSave(recipe) {
    addRecipe(recipe);
    navigate(`/recipe/${recipe.idMeal}`);
  }

  return (
    <div className="container">
      <div className="section-head">
        <h2>Add a new recipe</h2>
      </div>
      <RecipeForm onSave={handleSave} />
    </div>
  );
}

export default AddRecipe;