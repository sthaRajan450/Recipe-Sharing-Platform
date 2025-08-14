import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useDispatch } from "react-redux";
import { data, useNavigate } from "react-router-dom";
import { fetchUser } from "../redux/slices/authSlice";
import { login, signUp } from "./Api";


export const useRecipes = (page, limit = 4) => {
  return useQuery({
    queryKey: ["recipes", page,limit],
    queryFn: async () => {
      const response = await axios.get(
        `http://localhost:9000/api/v1/recipe/all?page=${page}&limit=${limit}`
      );
      return response.data.data;
    },
    keepPreviousData: true,
  });
};

export const useLogin = () => {
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: (data) => login(data),
    onSuccess: (data) => {
      dispatch(fetchUser());
    },
    onError: (error) => {
      console.error("Login error:", error.response?.data || error.message);
    },
  });
};

export const useSignup = () => {
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: (data) => signUp(data),
    onSuccess: (data) => {
      alert(data.message);
      dispatch(fetchUser());
    },
    onError: (error) => {
      console.error("Signup error:", error.response?.data || error.message);
    },
  });
};
export const useDelteRecipe = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (recipeId) => {
      const response = await axios.delete(
        `http://localhost:9000/api/v1/recipe/${recipeId}`
      );
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(["recipes"]);
    },
  });
};
export const useAddRecipe = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (data) => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("ingredients", data.ingredients);
      formData.append("instructions", data.instructions);
      formData.append("prepTimeMinutes", data.prepTimeMinutes);
      formData.append("cookTimeMinutes", data.cookTimeMinutes);
      formData.append("servings", data.servings);
      formData.append("difficulty", data.difficulty);
      formData.append("cuisine", data.cuisine);
      formData.append("caloriesPerServing", data.caloriesPerServing);
      formData.append("image", data.image[0]);
      const response = await axios.post(
        "http://localhost:9000/api/v1/recipe/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(["recipes"]);
      navigate("/recipes");
    },
    onError: (error) => {
      alert(error.response?.data?.message || "Failed to add recipe");
    },
  });
};

export const useUpdateRecipe = (recipeId) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (data) => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("cuisine", data.cuisine);
      formData.append("prepTimeMinutes", data.prepTimeMinutes);
      formData.append("cookTimeMinutes", data.cookTimeMinutes);
      formData.append("servings", data.servings);
      formData.append("difficulty", data.difficulty);
      formData.append("caloriesPerServing", data.caloriesPerServing);
      formData.append("ingredients", data.ingredients);
      formData.append("instructions", data.instructions);

      if (data.image?.[0]) {
        formData.append("image", data.image[0]);
      }

      const response = await axios.patch(
        `http://localhost:9000/api/v1/recipe/${recipeId}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(["recipes"]);
      navigate("/recipes");
    },
    onError: (error) => {
      console.error("Failed to update recipe:", error.message);
    },
  });
};
