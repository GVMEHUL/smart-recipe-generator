import React, { useState, useEffect } from "react";

export default function RecipeCard({ recipe }) {
  const [rating, setRating] = useState(() => {
    const saved = localStorage.getItem(`rating_${recipe.id}`);
    return saved ? Number(saved) : 0;
  });
  const [fav, setFav] = useState(() => localStorage.getItem(`fav_${recipe.id}`) === "1");

  useEffect(() => {
    localStorage.setItem(`rating_${recipe.id}`, rating);
  }, [rating, recipe.id]);

  useEffect(() => {
    localStorage.setItem(`fav_${recipe.id}`, fav ? "1" : "0");
  }, [fav, recipe.id]);

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 10, padding: 12 }}>
      <h3>{recipe.title}</h3>
      <p>
        <b>Match:</b> {(recipe.score * 100).toFixed(0)}% ({recipe.matchedCount}/
        {recipe.ingredients.length})
      </p>
      <p>
        <b>Cuisine:</b> {recipe.cuisine} • <b>Time:</b> {recipe.time_minutes} min
      </p>

      <h4>Ingredients</h4>
      <ul style={{ textAlign: "left" }}>
        {recipe.ingredients.map((i, idx) => (
          <li key={idx}>{i.qty} {i.name}</li>
        ))}
      </ul>

      <h4>Steps</h4>
      <ol style={{ textAlign: "left" }}>
        {recipe.steps.map((s, idx) => <li key={idx}>{s}</li>)}
      </ol>

      <p>
        <b>Calories:</b> {recipe.nutrition.calories} kcal • <b>Protein:</b> {recipe.nutrition.protein_g}g
      </p>

      <div style={{ marginTop: 8 }}>
        <label>
          Rating:
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))} style={{ marginLeft: 8 }}>
            {[0,1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>

        <button onClick={() => setFav(!fav)} style={{ marginLeft: 12 }}>
          {fav ? "Unsave" : "Save"}
        </button>
      </div>
    </div>
  );
}
