import { Router } from "express";
import db from "../firestore";
import { v4 as uuid } from "uuid";

const router = Router();
const col = db.collection("teams");

// Create a new team
router.post("/", async (req, res) => {
  try {
    const { name, league, country } = req.body;
    if (!name) {
      return res.status(400).json({ error: "name is required" });
    }

    const id = uuid();
    const data = {
      name,
      league: league ?? null,
      country: country ?? null,
      createdAt: new Date().toISOString(),
    };

    await col.doc(id).set(data);
    res.status(201).json({ id, ...data });
  } catch (err) {
    console.error("create team error", err);
    res.status(500).json({ error: "internal error" });
  }
});

// List teams
router.get("/", async (_req, res) => {
  try {
    const snap = await col.orderBy("createdAt", "desc").limit(100).get();
    const teams: any[] = [];
    snap.forEach((d) => teams.push({ id: d.id, ...d.data() }));
    res.json(teams);
  } catch (err) {
    console.error("get teams error", err);
    res.status(500).json({ error: "internal error" });
  }
});

export default router;
