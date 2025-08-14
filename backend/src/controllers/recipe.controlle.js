const Recipe = require("../models/recipe.mode");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const uploadOnCloudinary = require("../utils/cloudinary");

const addRecipe = asyncHandler(async (req, res) => {
  const {
    name,
    ingredients,
    instructions,
    prepTimeMinutes,
    cookTimeMinutes,
    servings,
    difficulty,
    cuisine,
    caloriesPerServing,
  } = req.body;

  if (!name || !ingredients || !instructions) {
    throw new ApiError(400, "Name, ingredients, and instructions are required");
  }

  const recipeLocalPath = req.file?.path;

  if (!recipeLocalPath) {
    throw new ApiError(400, "Recipe file path is required");
  }

  const recipeImage = await uploadOnCloudinary(recipeLocalPath);
  if (!recipeImage) {
    throw new ApiError(500, "Failed to upload image to Cloudinary");
  }

  const arrIngredients = ingredients.split(",").map((i) => i.trim());
  const arrInstructions = instructions.split(",").map((i) => i.trim());

  const recipe = await Recipe.create({
    name,
    ingredients: arrIngredients,
    instructions: arrInstructions,
    prepTimeMinutes,
    cookTimeMinutes,
    servings,
    difficulty,
    cuisine,
    caloriesPerServing,
    image: recipeImage,
    user: req.user._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, "Recipe added successfully", recipe));
});

const getRecipes = asyncHandler(async (req, res) => {
  let { page = 1, limit = 10 } = req.query;
  page = parseInt(page);
  limit = parseInt(limit);

  const totalItems = await Recipe.countDocuments();
  const totalPages = Math.ceil(totalItems / limit);

  const recipes = await Recipe.find()
    .skip((page - 1) * limit)
    .limit(limit);

  if (!recipes.length) {
    return res.status(200).json(
      new ApiResponse(200, "No recipes found", [], {
        page,
        totalPages,
        totalItems,
      })
    );
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, "Recipes fetched successfully", {
        recipes,
        page,
        totalPages,
        totalItems,
      })
    );
});

const getRecipe = asyncHandler(async (req, res) => {
  const recipeId = req.params.id;

  const recipe = await Recipe.findById(recipeId);
  if (!recipe) {
    throw new ApiError(404, "Recipe not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, "Recipe fetched successfully", recipe));
});

const updateRecipe = asyncHandler(async (req, res) => {
  const recipeId = req.params.id;
  const recipe = await Recipe.findById(recipeId);
  if (!recipe) {
    throw new ApiError(404, "Recipe not found");
  }

  console.log(req.body);
  const {
    name,
    ingredients,
    instructions,
    prepTimeMinutes,
    cookTimeMinutes,
    servings,
    difficulty,
    cuisine,
    caloriesPerServing,
  } = req.body;

  const arrIngredients = ingredients
    ? ingredients
        .split(",")
        .map((i) => i.trim())
        .filter((i) => i)
    : recipe.ingredients;

  const arrInstructions = instructions
    ? instructions
        .split(",")
        .map((i) => i.trim())
        .filter((i) => i)
    : recipe.instructions;

  let recipeImage = recipe.image;
  if (req.file?.path) {
    const uploadedImage = await uploadOnCloudinary(req.file.path);
    if (!uploadedImage) {
      throw new ApiError(500, "Failed to upload image to Cloudinary");
    }
    recipeImage = uploadedImage;
  }

  const updatedRecipe = await Recipe.findByIdAndUpdate(
    recipeId,
    {
      name,
      ingredients: arrIngredients,
      instructions: arrInstructions,
      prepTimeMinutes,
      cookTimeMinutes,
      servings,
      difficulty,
      cuisine,
      caloriesPerServing,
      image: recipeImage,
    },
    { new: true, runValidators: true }
  );

  return res
    .status(200)
    .json(new ApiResponse(200, "Recipe updated successfully", updatedRecipe));
});

const deleteRecipe = asyncHandler(async (req, res) => {
  const recipeId = req.params.id;
  const recipe = await Recipe.findById(recipeId);
  if (!recipe) {
    throw new ApiError(404, "Recipe not found");
  }
  await Recipe.findByIdAndDelete(recipeId);
  return res
    .status(200)
    .json(new ApiResponse(200, "Recipe removed successfully"));
});

module.exports = {
  addRecipe,
  getRecipes,
  getRecipe,
  updateRecipe,
  deleteRecipe,
};
