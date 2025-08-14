import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const RecipeDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const recipe = location.state;
  console.log(recipe);
  if (!recipe) {
    return (
      <p className="text-center mt-10 text-red-500">No recipe details found.</p>
    );
  }

  return (
    <div className="w-ful mx-auto p-8 sm:p-20 h-full bg-purple-500/10 ">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mt-8 sm:mt-2 text-blue-500 hover:underline mb-4"
      >
        <ArrowLeft size={20} /> Back to Recipes
      </button>

      <div className="w-full h-76 overflow-hidden rounded-xl shadow-lg mb-6">
        <img
          src={recipe.image}
          className="w-full h-full object-cover"
          alt={recipe.name}
        />
      </div>

      <h1 className="text-3xl font-bold mb-3">{recipe.name}</h1>
      <div className="flex flex-wrap gap-4 mb-4 text-gray-600">
        <p>
          <span className="font-semibold">Cuisine:</span> {recipe.cuisine}
        </p>
        <p>
          <span className="font-semibold">Difficulty:</span> {recipe.difficulty}
        </p>
        <p>
          <span className="font-semibold">Rating:</span> ⭐ {recipe.servings}
        </p>
      </div>
      <div className="flex flex-col  space-y-4 sm:flex-row sm:gap-30">
        {recipe.ingredients && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {recipe.ingredients.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>
        )}

        {recipe.instructions && (
          <div >
            <h2 className="text-xl font-semibold mb-2">Instructions</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {recipe.instructions.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetail;
