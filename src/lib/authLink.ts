/**
 * Reads the one-time code that a HomeCents auth email puts in its link.
 *
 * The Supabase email templates link straight to this site, e.g.
 *   /update-password?token_hash=...&type=recovery
 *   /welcome?token_hash=...&type=email
 * so the email holds no supabase.co link. The page checks the code with
 * supabase.auth.verifyOtp() only when the person presses a button, so a mail
 * scanner that opens every link can't use the one-time code up first.
 */
export type AuthLinkType = "recovery" | "email" | "signup";

export type AuthLink = { tokenHash: string; type: AuthLinkType };

const ALLOWED: readonly AuthLinkType[] = ["recovery", "email", "signup"];

export function parseAuthLink(
  search: string,
  expected: readonly AuthLinkType[] = ALLOWED,
): AuthLink | null {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const tokenHash = (params.get("token_hash") || "").trim();
  const type = (params.get("type") || "").trim() as AuthLinkType;
  if (!tokenHash || tokenHash.length > 512 || !/^[A-Za-z0-9_-]+$/.test(tokenHash)) return null;
  if (!ALLOWED.includes(type) || !expected.includes(type)) return null;
  return { tokenHash, type };
}

/** Supabase's "signup" type is the older name for "email". */
export function otpType(type: AuthLinkType): "recovery" | "email" {
  return type === "recovery" ? "recovery" : "email";
}
