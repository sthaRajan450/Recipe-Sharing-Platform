const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const verifyToken = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) {
    throw new ApiError(401, "Unauthorized request: No token provided");
  }

  const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
  const user = await User.findById(decodedToken.id).select("-password");
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  req.user = user;
  next();
});

const isAdmin = asyncHandler(async (req, res, next) => {
  if (!req.user) {
    throw new ApiError(401, "Unauthorized: User not authenticated");
  }

  if (req.user.role !== "admin") {
    throw new ApiError(403, "Forbidden: Admins only");
  }
  next();
});

module.exports = { verifyToken, isAdmin };
