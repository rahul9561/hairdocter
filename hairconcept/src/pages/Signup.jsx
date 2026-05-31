import React, { useState } from "react";

import {
  signup,
  login,
} from "../api/userApi";

import { useNavigate } from "react-router-dom";

const Signup = () => {

  const [isLogin, setIsLogin] =
    useState(false);
    const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      setError("");

      setMessage("");

      const res = isLogin
        ? await login(formData)
        : await signup(formData);

      // SAVE TOKEN
      localStorage.setItem(
        "token",
        res.token
      );

      // SAVE USER
      localStorage.setItem(
        "user",
        JSON.stringify(res.user)
      );

      setMessage(
        isLogin
          ? "Login Successful"
          : "Signup Successful"
      );

      setFormData({
        email: "",
        password: "",
      });

      navigate("/admin-panel");

    } catch (error) {

      setError(
        error.message ||
          "Something went wrong"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">

        {/* HEADER */}
        <div className="text-center mb-8">

          <span className="inline-block px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold">
            AUTH SYSTEM
          </span>

          <h1 className="mt-5 text-4xl font-black">

            {isLogin
              ? "Welcome Back"
              : "Create Account"}

          </h1>

          <p className="mt-3 text-zinc-400">

            {isLogin
              ? "Login with your account"
              : "Signup using email and password"}

          </p>

        </div>

        {/* TOGGLE */}
        <div className="flex bg-zinc-950 rounded-xl p-1 mb-8">

          <button
            type="button"
            onClick={() =>
              setIsLogin(false)
            }
            className={`w-1/2 py-3 rounded-xl font-semibold transition-all duration-300 ${
              !isLogin
                ? "bg-orange-500 text-white"
                : "text-zinc-400"
            }`}
          >
            Signup
          </button>

          <button
            type="button"
            onClick={() =>
              setIsLogin(true)
            }
            className={`w-1/2 py-3 rounded-xl font-semibold transition-all duration-300 ${
              isLogin
                ? "bg-orange-500 text-white"
                : "text-zinc-400"
            }`}
          >
            Login
          </button>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* EMAIL */}
          <div>

            <label className="block mb-2 text-sm font-medium text-zinc-300">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          {/* PASSWORD */}
          <div>

            <label className="block mb-2 text-sm font-medium text-zinc-300">
              Password
            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-3 text-sm text-orange-400"
              >

                {showPassword
                  ? "Hide"
                  : "Show"}

              </button>

            </div>

          </div>

          {/* FORGOT PASSWORD */}
          {isLogin && (
            <div className="text-right">

              <button
                type="button"
                className="text-sm text-orange-400 hover:text-orange-300"
              >
                Forgot Password?
              </button>

            </div>
          )}

          {/* ERROR */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {message && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl text-sm">
              {message}
            </div>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 transition-all duration-300 py-3 rounded-xl font-bold text-lg"
          >

            {loading
              ? isLogin
                ? "Logging in..."
                : "Creating..."
              : isLogin
              ? "Login"
              : "Signup"}

          </button>

        </form>

      </div>
    </div>
  );
};

export default Signup;