import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { fetchUser, logout as logoutRedux } from "../redux/slices/authSlice";
import { Menu, X } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import AuthModal from "./AuthModal";

const Navbar = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [auth0LoggedOut, setAuth0LoggedOut] = useState(false);

  const { isAuth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { isAuthenticated, logout: logoutAuth0 } = useAuth0();

  // Handle scroll style change
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
  }, [mobileMenuOpen]);

  const logoutUser = async () => {
    try {
      // Logout from backend
      await axios.post(
        "http://localhost:9000/api/v1/user/logout",
        {},
        { withCredentials: true }
      );

      // Update Redux instantly
      dispatch(logoutRedux());

      // If using Auth0, also logout there but mark locally as logged out
      if (isAuthenticated) {
        setAuth0LoggedOut(true);
        logoutAuth0({ returnTo: window.location.origin });
      }
    } catch (error) {
      console.error("Failed to logout user", error.message);
    }
  };

 
  const isLoggedIn = (isAuth || isAuthenticated) && !auth0LoggedOut;

  return (
    <>
      <div
        className={`flex justify-between px-6 md:px-20 py-4 items-center fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "backdrop-blur-md bg-white/30 shadow-md" : "bg-transparent"
        }`}
      >
        <NavLink to="/" className="text-2xl font-bold">
          Recipe<span className="text-blue-500">Sharing</span>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-x-10 items-center text-[16px]">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-blue-500 border-b-2 border-blue-500"
                : "hover:text-gray-500 transition-colors duration-200"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/recipes"
            className={({ isActive }) =>
              isActive
                ? "text-blue-500 border-b-2 border-blue-500"
                : "hover:text-gray-500 transition-colors duration-200"
            }
          >
            Recipes
          </NavLink>

          {isLoggedIn && (
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-500 border-b-2 border-blue-500"
                  : "hover:text-gray-500 transition-colors duration-200"
              }
            >
              Profile
            </NavLink>
          )}

          {isLoggedIn ? (
            <button
              onClick={logoutUser}
              className="bg-red-500 px-5 py-2 rounded-lg text-white font-semibold hover:bg-red-600"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => setShowAuth(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200"
            >
              Login | Sign Up
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-800"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-full bg-white/90 backdrop-blur-sm z-40 flex flex-col items-center justify-center gap-6 text-lg transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <NavLink
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="hover:text-blue-500"
        >
          Home
        </NavLink>
        <NavLink
          to="/recipes"
          onClick={() => setMobileMenuOpen(false)}
          className="hover:text-blue-500"
        >
          Recipes
        </NavLink>
        {isLoggedIn && (
          <NavLink
            to="/profile"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-blue-500"
          >
            Profile
          </NavLink>
        )}
        {isLoggedIn ? (
          <button
            onClick={() => {
              logoutUser();
              setMobileMenuOpen(false);
            }}
            className="bg-red-500 px-5 py-2 rounded-lg text-white font-semibold hover:bg-red-600"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => {
              setShowAuth(true);
              setMobileMenuOpen(false);
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600"
          >
            Login | Sign Up
          </button>
        )}
      </div>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
};

export default Navbar;
