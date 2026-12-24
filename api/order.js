import { neon } from "@neondatabase/serverless";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { name, phone, perfume } = req.body || {};
  if (!name || !phone || !perfume)
    return res.status(400).json({ error: "Details missing" });

  const sql = neon(process.env.DATABASE_URL);
  await sql`INSERT INTO orders (name, phone, perfume)
            VALUES (${name}, ${phone}, ${perfume})`;
  res.status(200).json({ ok: true });
}
