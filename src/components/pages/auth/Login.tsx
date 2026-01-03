import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store";
import { loginUser, clearError, getMe } from "@/store/slices/authSlice";
import AuthShell from "./AuthShell";
import AuthCard from "./AuthCard";
import leftIllustration from "../../../../src/assests/8174450_3857424 1.svg";
import loginHero from "../../../../src/assests/C_E_Learning [Converted]-01 1.svg";
import TextField from "@/components/shared/ui/TextField";
import Button from "@/components/shared/ui/Button";

import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { user, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !user) {
      dispatch(getMe());
    }
  }, [user, dispatch]);

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    dispatch(loginUser({ email, password }))
      .unwrap()
      .then(() => {
        dispatch(getMe());
      })
      .catch((err) => {
        console.error("Login failed:", err);
      });
  }

  function handleEmailChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
    setErrors((prev) => ({ ...prev, email: undefined }));
    if (error) dispatch(clearError());
  }

  function handlePasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPassword(e.target.value);
    setErrors((prev) => ({ ...prev, password: undefined }));
    if (error) dispatch(clearError());
  }

  return (
    <AuthShell leftImage={leftIllustration} title="One Click To go All Digital">
      <AuthCard heroImage={loginHero}>
        <form onSubmit={onSubmit} className="space-y-4">
          <TextField
            label="Email"
            name="email"
            placeholder="Enter user name"
            value={email}
            onChange={handleEmailChange}
            autoComplete="username"
          />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email}</p>
          )}

          <div className="relative">
            <TextField
              label="Password*"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter Your Password"
              value={password}
              onChange={handlePasswordChange}
              autoComplete="current-password"
            />

            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-[38px] text-gray-500"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {errors.password && (
            <p className="text-xs text-red-500">{errors.password}</p>
          )}

          {error && <p className="text-xs text-red-500 text-center">{error}</p>}

          <div className="flex items-center justify-between pt-1">
            <Link
              to="/reset-password"
              className="text-xs text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>

            <Button type="submit" className="w-[130px]" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Signin"}
            </Button>
          </div>
        </form>
      </AuthCard>
    </AuthShell>
  );
}
