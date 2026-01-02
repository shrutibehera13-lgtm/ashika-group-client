import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store";

import { loginUser, clearError } from "@/store/slices/authSlice";

import AuthShell from "./AuthShell";
import AuthCard from "./AuthCard";
import leftIllustration from "../../../../src/assests/8174450_3857424 1.svg";
import loginHero from "../../../../src/assests/C_E_Learning [Converted]-01 1.svg";
import TextField from "@/components/shared/ui/TextField";
import Button from "@/components/shared/ui/Button";

export default function LoginPage() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { user, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔁 Redirect after login
  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  }

  // Clear error when typing
  function handleEmailChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
    if (error) dispatch(clearError());
  }

  function handlePasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPassword(e.target.value);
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

          <TextField
            label="Password*"
            name="password"
            type="password"
            placeholder="Enter Your Password"
            value={password}
            onChange={handlePasswordChange}
            autoComplete="current-password"
          />

          {/* ❌ Error Message */}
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
