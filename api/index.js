/**
 * Holland Diensten API – Vercel serverless entry
 */
const path = require("path");
const express = require("express");

let cors, helmet, rateLimit, createClient;
try {
  require("dotenv").config();
} catch (_) {}
try {
  cors = require("cors");
} catch (_) {}
try {
  helmet = require("helmet");
} catch (_) {}
try {
  rateLimit = require("express-rate-limit");
} catch (_) {}
try {
  createClient = require("@supabase/supabase-js").createClient;
} catch (_) {}

const app = express();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const supabase =
  createClient && supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey)
    : null;

const demoQuotes = [];

if (helmet) app.use(helmet({ contentSecurityPolicy: false }));
if (cors && process.env.CORS_ORIGIN && process.env.CORS_ORIGIN !== "*") app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json({ limit: "32kb" }));

const quoteLimiter = rateLimit
  ? rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 20,
      message: { error: "Too many requests." },
    })
  : (_req, _res, next) => next();

// ---------- Health ----------
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "holland-diensten-api",
    db: supabase ? "supabase" : "demo-memory",
    time: new Date().toISOString(),
  });
});

// ---------- Quotes ----------
app.post("/api/quotes", quoteLimiter, async (req, res) => {
  try {
    const result = await handleQuote(req.body);
    if (result.error)
      return res.status(result.status).json({ error: result.error });
    res.status(201).json(result.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
});

app.get("/api/quotes", async (req, res) => {
  const secret = req.headers["x-admin-secret"] || req.query.secret;
  if (!process.env.ADMIN_SECRET || secret !== process.env.ADMIN_SECRET) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  if (supabase) {
    const { data, error } = await supabase
      .from("quotes")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) return res.status(500).json({ error: error.message });
    return res.json({ quotes: data });
  }
  res.json({ quotes: demoQuotes.slice().reverse(), mode: "demo" });
});

// ---------- Partnerships ----------
app.post("/api/partnerships", quoteLimiter, async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.status(400).json({ error: "Invalid enquiry." });
  if (b.consent !== "yes") return res.status(400).json({ error: "Consent is required." });
  const row = {};
  for (const k of ["name", "company", "email", "country", "type", "message"]) {
    row[k] = String(b[k] || "").trim().slice(0, k === "message" ? 2000 : 200);
    if (!row[k]) return res.status(400).json({ error: "Missing " + k });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email))
    return res.status(400).json({ error: "Invalid enquiry." });
  row.consent = true;
  if (!supabase) return res.status(503).json({ error: "Enquiries are unavailable." });
  const { error } = await supabase.from("partnerships").insert([row]);
  if (error) {
    console.error(error);
    return res.status(500).json({ error: "Database error." });
  }
  res.status(201).json({ success: true });
});

// ---------- Static assets + 404 ----------
const publicPath = path.join(__dirname, "..", "public");
app.use(express.static(publicPath));
["about","projects","global-presence","contact","privacy-policy","cookie-policy","renewable-energy"].forEach(function(p){ app.get("/"+p,(req,res)=>res.sendFile(p+".html",{root:publicPath})); });
app.use((_req, res) => {
  res.status(404).type("text/plain").send("Not Found");
});

// ---------- Shared logic ----------
async function handleQuote(body) {
  const { name, email, phone, service, message, lang, website, consent } = body || {};
  if (website) return { status: 400, error: "Rejected." };
  if (consent !== "yes") return { status: 400, error: "Consent is required." };

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return { status: 400, error: "Name is required (min 2 characters)." };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 400, error: "Valid email is required." };
  }
  const allowed = [
    "renewable",
    "distribution",
    "home",
    "logistics",
    "concierge",
    "maint",
    "elec",
    "plumb",
    "deco",
  ];
  if (!service || !allowed.includes(service)) {
    return { status: 400, error: "Valid service is required." };
  }

  const payload = {
    name: name.trim().slice(0, 120),
    email: email.trim().toLowerCase().slice(0, 200),
    phone: phone ? String(phone).trim().slice(0, 40) : null,
    service,
    message: message ? String(message).trim().slice(0, 2000) : null,
    lang: lang === "nl" ? "nl" : "en",
    status: "new",
    consent: true,
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    const { data, error } = await supabase
      .from("quotes")
      .insert([payload])
      .select("id, created_at")
      .single();
    if (error) {
      console.error("Supabase error:", error);
      return { status: 500, error: "Database error. Please try again." };
    }
    return {
      data: { success: true, id: data.id, created_at: data.created_at },
    };
  }

  // Never report success on the live site when nothing can be stored
  if (process.env.VERCEL) return { status: 503, error: "Enquiries are unavailable." };

  const id = "demo-" + Date.now();
  demoQuotes.push({ id, ...payload });
  console.log("[DEMO] Quote saved:", {
    id,
    name: payload.name,
    service: payload.service,
  });
  return {
    data: { success: true, id, created_at: payload.created_at, mode: "demo" },
  };
}

// Vercel serverless export
module.exports = app;

// Local development: start server when run with "npm start"
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log("\n🚀 Holland Diensten running at http://localhost:" + PORT);
    console.log(
      "   DB mode: " + (supabase ? "Supabase" : "Demo (in-memory)") + "\n",
    );
  });
}
