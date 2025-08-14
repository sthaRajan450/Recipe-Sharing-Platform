const express = require("express");
const { verifyToken, isAdmin } = require("../middlewares/auth.middleware");
const {
  addRecipe,
  getRecipes,
  getRecipe,
  updateRecipe,
  deleteRecipe,
} = require("../controllers/recipe.controlle");
const upload = require("../middlewares/upload.middleware");
const recipeRouter = express.Router();
recipeRouter
  .route("/add")
  .post(verifyToken, isAdmin, upload.single("image"), addRecipe);

recipeRouter.route("/all").get(getRecipes);
recipeRouter.route("/:id").get(getRecipe);
recipeRouter.route("/:id").patch(upload.single("image"), updateRecipe);
recipeRouter.route("/:id").delete(deleteRecipe);
module.exports = recipeRouter;
