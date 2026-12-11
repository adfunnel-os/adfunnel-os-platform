"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function verifyRecoverySession() {
      if (!supabase) {
        setMessage("Supabase configuration is missing.");
        return;
      }

      const code = new URLSearchParams(window.location.search).get("code");

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (error) {
          setMessage("This password reset link is invalid or expired.");
          return;
        }

        window.history.replaceState({}, "", "/auth/reset-password");
      }

      const { data } = await supabase.auth.getSession();

      if (data.session) {
        setReady(true);
      } else {
        setMessage("A valid password reset session was not found. Request a new reset link.");
      }
    }

    void verifyRecoverySession();
  }, []);

  async function handleReset(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!supabase) {
      setMessage("Supabase configuration is missing.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    await supabase.auth.signOut();
    router.push("/login?message=password_updated");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080b14] px-5 py-10 text-white">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#111827] p-7 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-wide">
            <span className="text-indigo-400">AD</span>FUNNEL OS
          </h1>

          <h2 className="mt-5 text-xl font-semibold">Reset Password</h2>

          <p className="mt-2 text-sm text-slate-400">
            Create a new password for your account.
          </p>
        </div>

        {ready ? (
          <form onSubmit={handleReset} className="space-y-5">
            <div>
              <label htmlFor="password" className="mb-2 block text-sm text-slate-300">
                New Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                minLength={8}
                required
                className="w-full rounded-xl border border-slate-700 bg-[#080b14] px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="mb-2 block text-sm text-slate-300">
                Confirm New Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Enter password again"
                autoComplete="new-password"
                minLength={8}
                required
                className="w-full rounded-xl border border-slate-700 bg-[#080b14] px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            {message && (
              <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        ) : (
          <p role="status" className="rounded-lg bg-slate-800 p-4 text-sm text-slate-300">
            {message || "Verifying your password reset link..."}
          </p>
        )}

        <p className="mt-6 text-center text-sm text-slate-400">
          <Link href="/login" className="font-semibold text-indigo-400 hover:text-indigo-300">
            Back to Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
