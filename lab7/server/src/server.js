import express from "express";
import { eq } from "drizzle-orm";
import { db } from "./db/index.js";
import { events } from "./db/schema.js";

const app = express();
const PORT = 3000;

function sendError(res, status, code, message, details) {
  const error = { code, message };
  if (details) {
    error.details = details;
  }
  return res.status(status).json({ error });
}

function validateEvent(body) {
  const errors = {};
  if (typeof body.title !== "string" || body.title.trim() === "") {
    errors.title = "A title is required.";
  }
  if (typeof body.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(body.date)) {
    errors.date = "The date must look like 2026-12-31.";
  }
  if (typeof body.place !== "string" || body.place.trim() === "") {
    errors.place = "A place is required.";
  }
  return errors;
}

// ---- Middleware ----
app.use(express.json());

// ---- Routes ----
app.get("/api/events", async (req, res) => {
  const result = await db.select().from(events).orderBy(events.id);
  res.json(result);
});

app.post("/api/events", async (req, res) => {
  const body = req.body ?? {};
  const errors = validateEvent(body);

  if (Object.keys(errors).length > 0) {
    return sendError(res, 422, "VALIDATION_ERROR", "Please correct the event.", errors);
  }

  const [event] = await db
    .insert(events)
    .values({ title: body.title.trim(), date: body.date, place: body.place.trim() })
    .returning();

  return res.status(201).json(event);
});

app.delete("/api/events/:id", async (req, res) => {
  const deleted = await db
    .delete(events)
    .where(eq(events.id, Number(req.params.id)))
    .returning();

  if (deleted.length === 0) {
    return sendError(res, 404, "NOT_FOUND", `No event with id "${req.params.id}".`);
  }
  return res.status(204).end();
});

app.patch("/api/events/:id", async (req, res) => {
  const body = req.body ?? {};

  if (typeof body.going !== "boolean") {
    return sendError(res, 422, "VALIDATION_ERROR", "Please correct the event.", {
      going: "going must be true or false."
    });
  }

  const [event] = await db
    .update(events)
    .set({ going: body.going })
    .where(eq(events.id, Number(req.params.id)))
    .returning();

  if (!event) {
    return sendError(res, 404, "NOT_FOUND", `No event with id "${req.params.id}".`);
  }
  return res.json(event);
});

app.listen(PORT, () => console.log(`Events API on http://localhost:${PORT}`));
