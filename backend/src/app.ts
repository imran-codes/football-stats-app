import express from "express";
import cors from "cors";
import teamsRouter from "./routes/teams";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/teams", teamsRouter);

app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "football-backend" });
});

export default app;
