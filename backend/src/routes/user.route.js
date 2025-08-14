const express = require("express");
const { signUp, login, logout, getUser } = require("../controllers/user.controller");
const { verifyToken } = require("../middlewares/auth.middleware");
const userRouter = express.Router();

userRouter.route("/sign-up").post(signUp);
userRouter.route("/login").post(login);
userRouter.route("/logout").post(verifyToken, logout);
userRouter.route("/me").get(verifyToken, getUser);
module.exports = userRouter;
