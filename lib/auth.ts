import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const password = () => process.env.ADMIN_PASSWORD ?? "";
const secret = () => process.env.SESSION_SECRET ?? "";
export const configured = () => password().length >= 12 && secret().length >= 32;
const same = (a: string, b: string) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
const sign = (expires: string) => createHmac("sha256", secret() + password()).update(expires).digest("hex");

export async function isAdmin() {
  const [expires, mac] = ((await cookies()).get("admin")?.value ?? "").split(".");
  return configured() && !!mac && Number(expires) > Date.now() && same(mac, sign(expires));
}
export async function startSession(attempt: string) {
  if (!configured() || !same(attempt, password())) return false;
  const expires = String(Date.now() + 8 * 3600_000);
  (await cookies()).set("admin", `${expires}.${sign(expires)}`, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 8 * 3600 });
  return true;
}
