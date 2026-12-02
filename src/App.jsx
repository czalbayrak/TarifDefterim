import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import RecipeDetail from "./pages/RecipeDetail";
import Favourites from "./pages/Favourites";
import AddRecipe from "./pages/AddRecipe";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/add" element={<AddRecipe />} />
        </Routes>
      </main>
      <footer className="footer">
        TarifDefterim — Web Programming Final Project · Recipes from TheMealDB
      </footer>
    </>
  );
}

export default App;