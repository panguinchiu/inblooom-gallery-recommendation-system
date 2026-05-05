import { createHash } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "carol_admin";

function adminPassword() {
  return process.env.ADMIN_PASSWORD || "";
}

function sessionValue() {
  const password = adminPassword();
  if (!password) {
    return "";
  }

  return createHash("sha256").update(`carol-admin:${password}`).digest("hex");
}

export function isAdminAuthenticated() {
  const expected = sessionValue();

  if (!expected) {
    return false;
  }

  return cookies().get(cookieName)?.value === expected;
}

export function setAdminSession() {
  cookies().set(cookieName, sessionValue(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export function clearAdminSession() {
  cookies().delete(cookieName);
}

export function verifyPassword(password: string) {
  const expected = adminPassword();
  return Boolean(expected) && password === expected;
}
