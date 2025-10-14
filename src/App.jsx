import React, { useState, useEffect } from "react";
import recipesData from "./data/recipes.json";
import "./App.css";

import ImageUpload from "./components/ImageUpload";
import Filters from "./components/Filters";
import RecipeCard from "./components/RecipeCard";
import { matchRecipes } from "./utils/matching";

function App() {
  const [recipes] = useState(recipesData);
  const [ingredients, setIngredients] = useState([]);
  const [matches, setMatches] = useState([]);
  const [filters, setFilters] = useState({ diet: "any", difficulty: "any", maxTime: "" });

  function handleAddIngredient(e) {
    e.preventDefault();
    const input = e.target.elements.ingredient.value.trim().toLowerCase();
    if (input && !ingredients.includes(input)) {
      setIngredients((prev) => [...prev, input]);
    }
    e.target.reset();
  }

  function handleClearIngredients() {
    setIngredients([]);
  }

  // update matches whenever ingredients or filters change
  useEffect(() => {
    const results = matchRecipes(recipes, ingredients, filters);
    setMatches(results);
  }, [recipes, ingredients, filters]);

  return (
    <div className="App" style={{ padding: 20, textAlign: "center" }}>
      <h1>🍽 Smart Recipe Generator</h1>

      {/* input */}
      <form onSubmit={handleAddIngredient} style={{ marginTop: 12 }}>
        <input name="ingredient" placeholder="Enter ingredient (e.g., tomato)" style={{ padding: 8, width: 260 }} />
        <button type="submit" style={{ marginLeft: 8, padding: "8px 12px" }}>Add</button>
        <button type="button" onClick={handleClearIngredients} style={{ marginLeft: 8, padding: "8px 12px" }}>Clear Ingredients</button>
      </form>

      {/* image upload */}
      <div style={{ marginTop: 12 }}>
        <p><b>Or upload an image of ingredients</b></p>
        <ImageUpload onDetected={(detected) => setIngredients((prev) => Array.from(new Set([...prev, ...detected])))} />
      </div>

      {/* current ingredients */}
      <div style={{ marginTop: 12 }}>
        {ingredients.length > 0 ? <p><b>Your Ingredients:</b> {ingredients.join(", ")}</p> : <p>Add ingredients to get suggestions</p>}
      </div>

      {/* filters */}
      <Filters filters={filters} setFilters={setFilters} />

      <hr style={{ margin: "20px 0" }} />

      <h2>Matching Recipes</h2>
      {matches.length === 0 ? (
        <p>No matching recipes found. Try adding more ingredients or clearing filters.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
          {matches.map((r) => <RecipeCard key={r.id} recipe={r} />)}
        </div>
      )}
    </div>
  );
}

export default App;
