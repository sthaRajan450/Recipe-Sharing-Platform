import React from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { useUpdateRecipe } from "./useRecipeHooks";

const UpdateRecipe = () => {
  const { register, handleSubmit } = useForm();
  const location = useLocation();
  const recipe = location.state || {};

  const { mutate: updateRecipe, isLoading } = useUpdateRecipe(recipe._id);

  const onSubmit = (data) => {
    updateRecipe(data);
  };

  return (
    <div className="h-screen w-full bg-purple-500/10 p-20">
      <h1 className="text-3xl font-bold mb-6 text-center">Update Recipe</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-5xl mx-auto bg-white p-6 space-y-3 rounded-xl shadow-md grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <input
          type="text"
          defaultValue={recipe.name}
          placeholder="Recipe Name"
          {...register("name", { required: true })}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          defaultValue={recipe.cuisine}
          placeholder="Cuisine"
          {...register("cuisine", { required: true })}
          className="w-full p-2 border rounded"
        />

        <textarea
          defaultValue={recipe.ingredients?.join(",")}
          placeholder="Ingredients (comma separated)"
          {...register("ingredients", { required: true })}
          className="w-full p-2 border rounded md:col-span-2"
        />

        <textarea
          defaultValue={recipe.instructions?.join(",")}
          placeholder="Instructions (comma separated)"
          {...register("instructions", { required: true })}
          className="w-full p-2 border rounded md:col-span-2"
        />

        <input
          type="number"
          defaultValue={recipe.prepTimeMinutes}
          placeholder="Prep Time (minutes)"
          {...register("prepTimeMinutes", { required: true })}
          className="w-full p-2 border rounded"
        />

        <input
          type="number"
          defaultValue={recipe.cookTimeMinutes}
          placeholder="Cook Time (minutes)"
          {...register("cookTimeMinutes", { required: true })}
          className="w-full p-2 border rounded"
        />

        <input
          type="number"
          defaultValue={recipe.servings}
          placeholder="Servings"
          {...register("servings", { required: true })}
          className="w-full p-2 border rounded"
        />

        <input
          type="number"
          defaultValue={recipe.caloriesPerServing}
          placeholder="Calories per Serving"
          {...register("caloriesPerServing", { required: true })}
          className="w-full p-2 border rounded"
        />

        <select
          defaultValue={recipe.difficulty}
          {...register("difficulty", { required: true })}
          className="w-full p-2 border rounded"
        >
          <option value="">Select Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <input
          type="file"
          {...register("image")}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="md:col-span-2 w-full bg-blue-500 text-white p-4 rounded hover:bg-blue-600 transition"
        >
          {isLoading ? "Updating..." : "Update Recipe"}
        </button>
      </form>
    </div>
  );
};

export default UpdateRecipe;
