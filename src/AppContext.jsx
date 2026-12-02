import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

function loadList(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

export function AppProvider({ children }) {
  const [favourites, setFavourites] = useState(() => loadList("favourites"));
  const [myRecipes, setMyRecipes] = useState(() => loadList("myRecipes"));

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem("myRecipes", JSON.stringify(myRecipes));
  }, [myRecipes]);

  function isFavourite(id) {
    return favourites.includes(id);
  }

  function toggleFavourite(id) {
    if (favourites.includes(id)) {
      setFavourites(favourites.filter((favId) => favId !== id));
    } else {
      setFavourites([...favourites, id]);
    }
  }

  function addRecipe(recipe) {
    setMyRecipes([...myRecipes, recipe]);
  }

  function deleteRecipe(id) {
    setMyRecipes(myRecipes.filter((recipe) => recipe.idMeal !== id));
    setFavourites(favourites.filter((favId) => favId !== id));
  }

  return (
    <AppContext.Provider
      value={{ favourites, isFavourite, toggleFavourite, myRecipes, addRecipe, deleteRecipe }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}