import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const confirmationCookieName = "vls_enquiry_confirmation";
export const confirmationPath = "/thank-you";
const confirmationLifetime = 120;

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(`vls-enquiry-confirmation:${value}`).digest("base64url");
}

export function createConfirmationCookie(secret: string, secure: boolean) {
  const expires = Math.floor(Date.now() / 1000) + confirmationLifetime;
  const value = `${expires}.${randomBytes(16).toString("base64url")}`;
  return `${confirmationCookieName}=${value}.${sign(value, secret)}; Path=${confirmationPath}; Max-Age=${confirmationLifetime}; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`;
}

export function hasValidConfirmation(cookie: string | undefined, secret: string | undefined) {
  if (!cookie || !secret) return false;
  const match = /^(\d{10})\.([\w-]{22})\.([\w-]{43})$/.exec(cookie);
  if (!match) return false;
  const [, expires, nonce, signature] = match;
  if (Number(expires) <= Math.floor(Date.now() / 1000)) return false;
  return timingSafeEqual(Buffer.from(signature), Buffer.from(sign(`${expires}.${nonce}`, secret)));
}
