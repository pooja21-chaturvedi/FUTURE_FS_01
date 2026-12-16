import express from "express";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { Resend } from "resend";

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

app.set("trust proxy", 1);
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: "10kb" }));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 });

app.post("/api/contact", limiter, async (req, res) => {
  const { name, email, subject, message, website } = req.body ?? {};
  if (website) return res.json({ ok: true }); // spam bot trap

  const valid = [name, email, subject, message].every(
    (v) => typeof v === "string" && v.trim() && v.length <= 2000
  );
  if (!valid || !/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ error: "Please fill all fields correctly." });

  const { error } = await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: process.env.MY_EMAIL,
    replyTo: email,
    subject: `Portfolio: ${subject}`,
    text: `From: ${name} (${email})\n\n${message}`,
  });
  if (error) {
    console.error(error);
    return res.status(500).json({ error: "Could not send message." });
  }
  res.json({ ok: true });
});

app.listen(process.env.PORT || 5000, () => console.log("Server running"));