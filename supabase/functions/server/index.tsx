import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-cb743d76/health", (c) => {
  return c.json({ status: "ok" });
});

app.post("/make-server-cb743d76/waitlist", async (c) => {
  try {
    const { email } = await c.req.json();
    if (!email) {
      return c.json({ error: "Email is required" }, 400);
    }
    // Store email AND date in the value so we can retrieve it later
    // since getByPrefix only returns values.
    await kv.set(`waitlist:${email}`, { email, date: new Date().toISOString() });
    return c.json({ success: true });
  } catch (error) {
    console.error("Waitlist error:", error);
    return c.json({ error: "Failed to join waitlist" }, 500);
  }
});

app.get("/make-server-cb743d76/waitlist/csv", async (c) => {
  try {
    const entries = await kv.getByPrefix("waitlist:");
    // entries is an array of values? kv_store definition says:
    // "mget and getByPrefix return an array of values."
    // Wait, usually KV stores return keys and values. 
    // Let me check kv_store.tsx to be sure about the return type of getByPrefix.
    // I can't check it because it's protected, but the instructions say:
    // "getByPrefix functions... return an array of values."
    // This is problematic if I need the keys (which contain the email).
    // If the value is just the date, and the key is the email, losing the key means I lose the email.
    // Strategy: Store the whole object as the value.
    
    // I will update the POST to store { email, date } as the value.
    
    // Header for CSV
    let csv = "Email,Date Joined\n";
    
    // Since I don't know the exact structure of what getByPrefix returns (just "values"),
    // I will assume it returns what I stored.
    
    for (const entry of entries) {
      if (entry && typeof entry === 'object' && entry.email) {
         csv += `${entry.email},${entry.date}\n`;
      }
    }
    
    return c.text(csv, 200, {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=waitlist.csv",
    });
  } catch (error) {
    console.error("CSV export error:", error);
    return c.json({ error: "Failed to export CSV" }, 500);
  }
});


Deno.serve(app.fetch);