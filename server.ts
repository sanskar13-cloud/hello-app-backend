import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import { Pool } from "pg";

const app = express();

app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "reactdb",
  password: "Sanskar@13",
  port: 5432,
});


app.post("/save", async (req: Request, res: Response) => {
  try {
    const { value } = req.body;

    await pool.query(
      "INSERT INTO numbers(value) VALUES($1)",
      [value]
    );

    res.json({ message: "Saved successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error saving" });
  }
});
app.get("/numbers", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      "SELECT * FROM numbers ORDER BY id DESC"
    );

    res.json(result.rows);

  } catch (error) {
    console.error("FULL DB ERROR:", error); // ADD THIS LINE
    res.status(500).json({ error: "Failed to fetch data" });
  }
});



app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
