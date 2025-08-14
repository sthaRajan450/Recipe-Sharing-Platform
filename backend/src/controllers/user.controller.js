const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const signUp = asyncHandler(async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;
  console.log(req.body);
  if (!name || !email || !password || !confirmPassword) {
    throw new ApiError(400, "All fields are required");
  }
  const isExist = await User.findOne({ email: email });
  if (isExist) {
    throw new ApiError(400, "User already exist");
  }

  const user = await User.create({
    name,
    password,
    email,
    confirmPassword,
  });
  return res
    .status(201)
    .json(new ApiResponse(201, "User signed up successfully", user));
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  console.log(req.body);
  if (!email || !password) {
    throw new ApiError(400, "All fields are required");
  }
  const isExist = await User.findOne({ email: email });
  if (!isExist) {
    throw new ApiError(400, "User not registered, please signup");
  }

  const isPasswordValid = await isExist.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(400, "Inavlid password");
  }

  const token = isExist.generateToken();
  return res
    .status(200)
    .cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    })
    .json(new ApiResponse(200, "User loggedIn successfully"));
});

const logout = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user?.id);
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  res
    .status(200)
    .clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    })
    .json(new ApiResponse(200, "User logged out"));
});

const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("-password -token");
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, "User fetched successfully", user));
});

module.exports = { signUp, login, logout, getUser };
