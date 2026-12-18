# TarifDefterim 🍽️

**GitHub Repository:** https://github.com/czalbayrak/TarifDefterim

**TarifDefterim** is a recipe discovery and sharing web application built with React.
Users can search recipes by dish name or by ingredient, browse categories, save their favourite
recipes and add their own recipes to a personal notebook.

Web Programming – 2026 · Final Project

Cahide Zeynep Albayrak – 230408025

---

## Features

- **Popular recipes** and a **Recipe of the Day** on the home page
- **Search** recipes by name or by ingredient
- **Filter** recipes by category (Chicken, Beef, Pasta, Seafood, Vegetarian, Breakfast, Dessert)
- **Recipe detail page** with photo, ingredient list and step-by-step instructions
- **Favourites**: add or remove recipes with a heart button; the favourite count is shown in the navigation bar
- **Add / delete personal recipes** with a validated form
- Data is saved in the browser with **localStorage**, so it stays after the page is refreshed
- **Loading** and **empty state** messages, and friendly messages for network errors
- **Responsive design** for mobile and desktop

## Technologies

- HTML5, CSS3, JavaScript (ES6)
- [React](https://react.dev/) (with [Vite](https://vite.dev/))
- [React Router](https://reactrouter.com/)
- [TheMealDB API](https://www.themealdb.com/api.php)
- localStorage
- Git & GitHub, VS Code

## Pages

| Page | Path | Description |
|---|---|---|
| Home | `/` | Recipe of the day, search bar, categories, popular recipes, my recipes |
| Search Results | `/search` | Results for a name / ingredient search or a category |
| Recipe Detail | `/recipe/:id` | Full recipe with ingredients and instructions |
| My Favourites | `/favourites` | Recipes saved with the heart button |
| Add Recipe | `/add` | Form to add a personal recipe |

## API Endpoints (TheMealDB)

| Feature | Endpoint |
|---|---|
| Search recipes by name | `/search.php?s={name}` |
| Filter by main ingredient | `/filter.php?i={ingredient}` |
| List categories | `/categories.php` |
| Filter by category | `/filter.php?c={category}` |
| Recipe details by ID | `/lookup.php?i={id}` |
| Random recipe (Recipe of the Day) | `/random.php` |

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with favourite count
│   ├── RecipeCard.jsx      # Recipe card with image and heart button
│   ├── SearchBar.jsx       # Search by name or ingredient
│   ├── CategoryFilter.jsx  # Category buttons
│   ├── FavoriteButton.jsx  # Add / remove favourite
│   ├── RecipeForm.jsx      # Form for personal recipes
│   ├── Loading.jsx         # Loading message
│   └── EmptyState.jsx      # Empty / error message
├── pages/
│   ├── Home.jsx
│   ├── SearchResults.jsx
│   ├── RecipeDetail.jsx
│   ├── Favourites.jsx
│   └── AddRecipe.jsx
├── api.js                  # All TheMealDB requests and helper functions
├── AppContext.jsx          # Shared state: favourites and personal recipes (localStorage)
├── App.jsx                 # Layout and routes
├── main.jsx                # Entry point
└── index.css               # All styles
```

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/czalbayrak/TarifDefterim.git
cd TarifDefterim

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open the address shown in the terminal (usually `http://localhost:5173`).

## Data Storage

The app does not use a server. User data is stored in the browser's localStorage:

| Key | Content |
|---|---|
| `favourites` | Array of favourite recipe IDs |
| `myRecipes` | Array of personal recipe objects |
| `recipeOfTheDay` | Today's random recipe and the date |

Personal recipes get an ID like `user-1764694000000` (`"user-" + Date.now()`),
so the app can tell them apart from TheMealDB recipes.