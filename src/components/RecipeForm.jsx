import { useState } from "react";

const CATEGORIES = ["Chicken", "Beef", "Pasta", "Seafood", "Vegetarian", "Breakfast", "Dessert", "Other"];

function RecipeForm({ onSave }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Chicken");
  const [time, setTime] = useState(30);
  const [servings, setServings] = useState(4);
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [error, setError] = useState("");

  function toList(text) {
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line !== "");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "" || toList(ingredients).length === 0 || toList(steps).length === 0) {
      setError("Please fill in the recipe name, ingredients and steps.");
      return;
    }

    onSave({
      idMeal: "user-" + Date.now(),
      strMeal: name.trim(),
      strCategory: category,
      strMealThumb: null,
      time: Number(time),
      servings: Number(servings),
      ingredients: toList(ingredients),
      steps: toList(steps),
    });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Recipe name
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Grandma's Meatballs" />
      </label>

      <div className="form-row">
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Time (minutes)
          <input type="number" min="1" value={time} onChange={(e) => setTime(e.target.value)} />
        </label>
      </div>

      <label>
        Servings
        <input type="number" min="1" value={servings} onChange={(e) => setServings(e.target.value)} />
      </label>

      <label>
        Ingredients <span className="hint">One ingredient per line</span>
        <textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} />
      </label>

      <label>
        Instructions <span className="hint">One step per line</span>
        <textarea value={steps} onChange={(e) => setSteps(e.target.value)} />
      </label>

      {error && <p className="error">{error}</p>}

      <div>
        <button type="submit" className="btn">Save recipe</button>
      </div>
    </form>
  );
}

export default RecipeForm;