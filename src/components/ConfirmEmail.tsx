"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { otpType, parseAuthLink, type AuthLink } from "@/lib/authLink";

/**
 * Top of the welcome page. When the sign-up email links here with a one-time
 * code, the person presses a button to confirm their email, so a mail scanner
 * that opens the link can't use the code up. Without a code (older links that
 * Supabase already confirmed), it shows the plain welcome line.
 */
export default function ConfirmEmail() {
  // undefined until the address has been read, so a link with a code never
  // flashes the "already verified" line first.
  const [link, setLink] = useState<AuthLink | null | undefined>(undefined);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  useEffect(() => {
    setLink(parseAuthLink(window.location.search, ["email", "signup"]));
  }, []);

  const confirm = async () => {
    if (!link) return;
    setStatus("loading");
    const { error } = await supabase.auth.verifyOtp({
      token_hash: link.tokenHash,
      type: otpType(link.type),
    });
    if (error) {
      console.error(error);
      setStatus("error");
      return;
    }
    // Only clears this page's session; the person stays signed in elsewhere.
    await supabase.auth.signOut({ scope: "local" });
    window.history.replaceState(null, "", window.location.pathname);
    setStatus("done");
  };

  if (link === undefined) {
    return <p className="text-slate-600" aria-busy="true">&nbsp;</p>;
  }

  if (!link || status === "done") {
    return (
      <p className="text-slate-600">
        Your email has been verified. You&apos;re all set to start budgeting!
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-md">
      <p className="text-slate-600 mb-4">
        One more step: press the button to confirm your email address.
      </p>
      <button
        type="button"
        onClick={confirm}
        disabled={status === "loading"}
        className="w-full bg-brand text-white py-3 rounded-xl font-semibold hover:bg-ink transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Confirming..." : "Confirm my email"}
      </button>
      {status === "error" && (
        <p className="mt-4 text-red-700 text-sm">
          This link has expired or was already used. Sign in to the Home Cents app to get a new one.
        </p>
      )}
    </div>
  );
}
