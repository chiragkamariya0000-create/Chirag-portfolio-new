import { createDecipheriv, timingSafeEqual, createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

const WINDOW = 15 * 60 * 1000;
let fails: number[] = []; // shared limit on wrong guesses

const hash = (s: string) => createHash("sha256").update(s).digest();
const error = (message: string, status: number) => Response.json({ message }, { status });

export async function POST(req: Request) {
  const RESULT_KEY = process.env.RESULT_KEY?.trim();
  const RESULT_PASSCODE = process.env.RESULT_PASSCODE?.trim() || "1412";
  if (!RESULT_KEY) return error("Server setup missing: add RESULT_KEY in the environment.", 500);

  fails = fails.filter((t) => Date.now() - t < WINDOW);
  if (fails.length >= 10) return error("Too many wrong attempts. Try again in 15 minutes.", 429);

  const { sem, passcode } = await req.json().catch(() => ({}));
  if (typeof passcode !== "string" || !timingSafeEqual(hash(passcode), hash(RESULT_PASSCODE))) {
    fails.push(Date.now());
    return error("Incorrect passcode. Access denied.", 401);
  }
  if (!/^sem-[1-4]$/.test(sem)) return error("Result not found.", 404);

  const file = await readFile(path.join(process.cwd(), "private-results", `${sem}.enc`));
  const decipher = createDecipheriv("aes-256-gcm", Buffer.from(RESULT_KEY, "hex"), file.subarray(0, 12));
  decipher.setAuthTag(file.subarray(12, 28));
  const pdf = Buffer.concat([decipher.update(file.subarray(28)), decipher.final()]);
  return new Response(pdf, {
    headers: { "Content-Type": "application/pdf", "Cache-Control": "no-store" },
  });
}
