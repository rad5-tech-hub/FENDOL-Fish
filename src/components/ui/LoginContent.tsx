"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/src/contexts/AuthContext";
import { useToast } from "@/src/contexts/ToastContext";
import { buildAuthUrl, getSafeRedirectPath } from "@/src/lib/urls";

export default function Login() {
  const { login, isAuthenticated, isLoading } = useAuth();
  const { notify } = useToast();
  const navigate = useRouter();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const searchParams = useSearchParams();
  const redirectPath = getSafeRedirectPath(searchParams.get("redirect"), "/dashboard");
  const refParam = searchParams.get("ref");

  useEffect(() => {
    if (isAuthenticated) navigate.replace(redirectPath);
  }, [isAuthenticated, navigate, redirectPath]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    const result = await login(form.email.trim().toLowerCase(), form.password);
    if (result.success) {
      notify("Signed in successfully", "success");
      navigate.push(redirectPath);
    } else {
      const msg = result.error || "Login failed.";
      setError(msg);
      notify(msg, "error");
    }
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-2">
          <h1 className="type-heading text-primary">Sign in</h1>
          <p className="type-body text-on-surface-variant">
            Access your saved delivery details, orders, and referral balance.
          </p>
        </div>

        <div className="bg-surface border border-outline-variant rounded-2xl p-8">
          {error && (
            <div className="flex items-center gap-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 px-4 py-3 mb-6 rounded-xl">
              <AlertCircle size={16} className="text-red-600 shrink-0" />
              <p className="type-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" autoComplete="on">
            <div>
              <label
                htmlFor="email"
                className="block type-sm font-medium text-primary mb-2"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
                />
                <input
                  type="email"
                  name="email"
                  id="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-background border border-outline-variant py-3.5 pl-11 pr-4 type-body text-primary outline-none focus:border-secondary transition-colors duration-200"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block type-sm font-medium text-primary mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  autoComplete="current-password"
                  value={form.password}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, password: e.target.value }))
                  }
                  placeholder="Enter your password"
                  className="w-full rounded-xl bg-background border border-outline-variant py-3.5 pl-11 pr-11 type-body text-primary outline-none focus:border-secondary transition-colors duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200 disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center type-sm text-on-surface-variant">
            New to Fendol Fish?{" "}
            <Link
              href={buildAuthUrl("/signup", {
                redirect: searchParams.get("redirect"),
                ref: refParam,
              })}
              className="text-secondary font-semibold hover:underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
