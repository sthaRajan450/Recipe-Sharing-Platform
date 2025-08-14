import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDelteRecipe, useRecipes } from "../components/useRecipeHooks";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
const Recipies = () => {
  const { user, isAuth } = useSelector((state) => state.auth);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const deleteMutation = useDelteRecipe();
  const { isLoading, data, isError } = useRecipes(page);
  const { isAuthenticated } = useAuth0();
  if (isLoading) {
    return <p className="text-center mt-10 text-lg">Loading recipes...</p>;
  }
  if (isError) {
    return (
      <p className="text-center mt-10 text-red-500">Failed to load recipes.</p>
    );
  }
  const isLoggedIn = isAuth || isAuthenticated;
  return (
    <div className="p-8  sm:p-20 bg-purple-500/10 h-full w-full">
      <h1 className="text-5xl font-bold mb-6 text-center mt-10 sm:mt-1">
        🍽 Recipes
      </h1>

      <div className="flex justify-center sm:justify-between mb-10 items-center">
        {isLoggedIn && (
          <button
            onClick={() => {
              navigate("/add-recipe");
            }}
            className="bg-blue-500 text-white p-3 rounded-full cursor-pointer hover:bg-blue-700 transition-colors duration-200 w-40"
          >
            Add Recipe
          </button>
        )}

        <div className=" space-x-4 hidden sm:block">
          <button
            className="hover:text-blue-500 transition-colors duration-200 "
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page == 1}
          >
            <ArrowLeft size={40} />
          </button>

          <button
            className="hover:text-blue-500 transition-colors duration-200 "
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page == data.totalPages}
          >
            <ArrowRight size={40} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data?.recipes.map((recipe) => (
          <div
            onClick={() => navigate("/recipe-detail", { state: recipe })}
            key={recipe._id}
            className="bg-white shadow-md w-full rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-40 md:h-76 object-cover"
            />
            <div className="p-4 h-36">
              <h2 className="text-lg font-semibold mb-2">{recipe.name}</h2>
              <p className="text-sm text-gray-600 mb-1">
                <span className="font-medium">Cuisine:</span> {recipe.cuisine}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <span className="font-medium">Rating:</span> ⭐{" "}
                {recipe.servings}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Difficulty:</span>{" "}
                {recipe.difficulty}
              </p>
            </div>
            {user?.role === "admin" && (
              <div className="flex justify-evenly mb-5 items-center ">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteMutation.mutate(recipe._id);
                  }}
                  className="bg-blue-500 text-white p-3 rounded-full cursor-pointer hover:bg-blue-700 transition-colors duration-200 w-30"
                >
                  Delete
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/update-recipe", { state: recipe });
                  }}
                  className="bg-blue-500 text-white p-3 rounded-full cursor-pointer hover:bg-blue-700 transition-colors duration-200 w-30"
                >
                  Update
                </button>
              </div>
            )}
          </div>
        ))}
        <div className="flex gap-x-10 sm:hidden">
          <button
            className="hover:text-blue-500 transition-colors duration-200 "
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page == 1}
          >
            <ArrowLeft size={40} />
          </button>

          <button
            className="hover:text-blue-500 transition-colors duration-200 "
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page == data.totalPages}
          >
            <ArrowRight size={40} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Recipies;
