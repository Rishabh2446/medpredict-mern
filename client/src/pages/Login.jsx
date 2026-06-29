import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHeartbeat,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSpinner,
} from "react-icons/fa";
import { loginUser } from "../services/authService";
import toast from "react-hot-toast";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");

  const validateEmail = (val) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!val) return "Email is required";

    if (!emailRegex.test(val))
      return "Please enter a valid email address";

    return "";
  };

  const validatePassword = (val) => {
    if (!val) return "Password is required";

    if (val.length < 6)
      return "Password must be at least 6 characters";

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");
    setGeneralError("");

    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);

    if (emailErr || passwordErr) {
      setEmailError(emailErr);
      setPasswordError(passwordErr);
      return;
    }

    try {
      setIsLoading(true);

      const response = await loginUser({
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      toast.success("Login Successful");

      navigate("/profile");
    } catch (error) {
      console.log(error);

      setGeneralError(
        error.response?.data?.message || "Login Failed"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4">

      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-100/40 blur-3xl"></div>

      <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl"></div>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-2xl max-w-md w-full">

        <div className="flex flex-col items-center text-center mb-8">

          <Link
            to="/"
            className="flex items-center space-x-2 text-blue-600 mb-4"
          >
            <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100 shadow-sm">
              <FaHeartbeat className="h-8 w-8" />
            </div>
          </Link>

          <h2 className="text-2xl font-extrabold">
            Welcome Back
          </h2>

          <p className="text-slate-500 text-sm mt-1">
            Sign in to access your MedPredict account
          </p>

        </div>

        {generalError && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700">
            {generalError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>

            <label className="block text-sm font-semibold mb-2">
              Email Address
            </label>

            <div className="relative">

              <FaEnvelope className="absolute left-3 top-4 text-slate-400" />

              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);

                  if (emailError)
                    setEmailError(validateEmail(e.target.value));
                }}
                className="w-full pl-10 pr-4 py-3 border rounded-xl"
                placeholder="you@example.com"
              />

            </div>

            {emailError && (
              <p className="text-red-500 text-sm mt-1">
                {emailError}
              </p>
            )}

          </div>

          <div>

            <label className="block text-sm font-semibold mb-2">
              Password
            </label>

            <div className="relative">

              <FaLock className="absolute left-3 top-4 text-slate-400" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);

                  if (passwordError)
                    setPasswordError(validatePassword(e.target.value));
                }}
                className="w-full pl-10 pr-10 py-3 border rounded-xl"
                placeholder="••••••••"
              />

              <button
                type="button"
                className="absolute right-3 top-3"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>

            </div>

            {passwordError && (
              <p className="text-red-500 text-sm mt-1">
                {passwordError}
              </p>
            )}

          </div>

          <div className="flex items-center">

            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) =>
                setRememberMe(e.target.checked)
              }
            />

            <span className="ml-2 text-sm">
              Remember me
            </span>

          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold flex justify-center items-center"
          >
            {isLoading ? (
              <>
                <FaSpinner className="animate-spin mr-2" />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </button>

        </form>

        <div className="mt-8 text-center border-t pt-6">

          <p className="text-sm">
            Don't have an account?

            <Link
              to="/signup"
              className="text-blue-600 font-bold ml-1"
            >
              Sign Up
            </Link>

          </p>

        </div>
        <div className="mt-4 text-center">
          <button
            onClick={() => navigate("/")}
            className="text-blue-600 font-bold ml-1">
            Back to Home</button>
        </div>

      </div>

    </div>
  );
}

export default Login;