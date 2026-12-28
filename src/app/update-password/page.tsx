"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { parseAuthLink, type AuthLink } from "@/lib/authLink";

export default function UpdatePassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  // The reset email links here with a one-time code (?token_hash=...&type=recovery).
  // It is checked only when the person presses Update Password, so a mail
  // scanner that opens the link can't use it up. Older links that arrive with a
  // session in the address still work through supabase-js on its own.
  const [link, setLink] = useState<AuthLink | null>(null);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    setLink(parseAuthLink(window.location.search, ["recovery"]));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password.trim()) {
      setStatus("error");
      setMessage("Please enter a new password.");
      return;
    }

    if (password.length < 6) {
      setStatus("error");
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setStatus("error");
      setMessage("Passwords do not match.");
      return;
    }

    setStatus("loading");

    try {
      if (link && !verified) {
        const { error: verifyError } = await supabase.auth.verifyOtp({
          token_hash: link.tokenHash,
          type: "recovery",
        });
        if (verifyError) throw verifyError;
        setVerified(true);
        window.history.replaceState(null, "", window.location.pathname);
      }

      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) throw error;

      setStatus("success");
      setMessage("Your password has been updated! You can now sign in with your new password in the Home Cents app.");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setStatus("error");
      setMessage("Something went wrong. The reset link may have expired. Please request a new one.");
      console.error(error);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl border border-line p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-ink mb-2 text-center">
          Set New Password
        </h1>
        <p className="text-slate-600 text-center mb-8">
          Enter your new password below.
        </p>

        {status === "success" ? (
          <div className="text-center">
            <div className="text-5xl mb-4">✅</div>
            <p className="text-green-700 mb-4">{message}</p>
            <p className="text-slate-600 text-sm">
              You can close this page and open the Home Cents app.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                New Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-line focus:border-mint focus:ring-2 focus:ring-mint/40 outline-none transition"
                placeholder="••••••••"
                disabled={status === "loading"}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-line focus:border-mint focus:ring-2 focus:ring-mint/40 outline-none transition"
                placeholder="••••••••"
                disabled={status === "loading"}
              />
            </div>

            {status === "error" && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-700 text-sm">{message}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-brand text-white py-3 rounded-xl font-semibold hover:bg-ink transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Updating..." : "Update Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
