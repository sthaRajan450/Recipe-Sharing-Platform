import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Eye, EyeClosed } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { FcGoogle } from "react-icons/fc";
import { useLogin, useSignup } from "./useRecipeHooks";

const AuthModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { loginWithRedirect } = useAuth0();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();
  const passwordValue = watch("password");

  const { mutate: login } = useLogin();
  const { mutate: signUp } = useSignup();
  const onSubmit = async (data) => {
    if (isLogin) {
      login(data);
    } else {
      signUp(data);
    }
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0  flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
      <div className="bg-white m-4  p-6 rounded-lg shadow-lg w-full max-w-md relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {!isLogin && (
            <div>
              <label htmlFor="name" className="block mb-1 font-medium">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Full Name"
                {...register("name", {
                  required: !isLogin && "Full Name is required",
                })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block mb-1 font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Email"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
              })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block mb-1 font-medium">
              Password
            </label>
            <div className="flex border rounded-lg justify-between items-center">
              <input
                id="password"
                type={isPasswordShown ? "text" : "password"}
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Min length is 6" },
                })}
                className="w-full px-4 py-2 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsPasswordShown(!isPasswordShown)}
                className="p-2 focus:outline-none"
                aria-label={isPasswordShown ? "Hide password" : "Show password"}
              >
                {isPasswordShown ? <Eye /> : <EyeClosed />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          {!isLogin && (
            <div>
              <label
                htmlFor="confirmPassword"
                className="block mb-1 font-medium"
              >
                Confirm Password
              </label>
              <div className="flex border rounded-lg justify-between items-center">
                <input
                  id="confirmPassword"
                  type={isPasswordShown ? "text" : "password"}
                  placeholder="Confirm Password"
                  {...register("confirmPassword", {
                    required: !isLogin && "Confirm Password is required",
                    validate: (value) =>
                      value === passwordValue || "Passwords do not match",
                  })}
                  className="w-full px-4 py-2 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setIsPasswordShown(!isPasswordShown)}
                  className="p-2 focus:outline-none"
                  aria-label={
                    isPasswordShown ? "Hide password" : "Show password"
                  }
                >
                  {isPasswordShown ? <Eye /> : <EyeClosed />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          )}

          {isLogin && (
            <div className="flex justify-between">
              <div className="flex items-center gap-x-3">
                <input
                  type="checkbox"
                  id="rememberMe"
                  className="h-5 w-5"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                />
                <label htmlFor="rememberMe">Remember Me</label>
              </div>
              <Link to="#" className="text-sm underline text-blue-600">
                Forgot Password
              </Link>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="text-center mt-4">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            className="text-blue-500 hover:underline transition-all duration-300"
            onClick={() => {
              setIsLogin(!isLogin);
              reset();
            }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
        <div
          className="flex justify-center cursor-pointer "
          onClick={() => loginWithRedirect()}
        >
          <FcGoogle size={50} />
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
