import React, { useState } from "react";
import { Link } from "react-router-dom";
import AuthShell from "./AuthShell";
import AuthCard from "./AuthCard";

import leftIllustration from "../../../../src/assests/8174450_3857424 1.svg";
import loginHero from "../../../../src/assests/C_E_Learning [Converted]-01 1.svg";
import TextField from "@/components/shared/ui/TextField";
import Button from "@/components/shared/ui/Button";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log({ email });
  }

  return (
    <AuthShell leftImage={leftIllustration} title="One Click To go All Digital">
      <AuthCard heroImage={loginHero}>
        <div className="space-y-2 text-center">
          <h2 className="text-lg font-semibold text-slate-800">
            Reset Password
          </h2>
          <p className="text-xs text-slate-600">
            Enter Your Email Address And We Will Send You A Link To reset
            Password
          </p>
        </div>

        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <TextField
            label="Email"
            name="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-slate-600">
              Already Have An account?{" "}
              <Link to="/login" className="text-blue-600 hover:underline">
                Sign In
              </Link>
            </span>

            <Button type="submit" className="w-[140px]">
              Send To Email
            </Button>
          </div>
        </form>
      </AuthCard>
    </AuthShell>
  );
}
