import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Number Lookup
  app.get("/api/lookup", async (req, res) => {
    const { number } = req.query;
    const apiKey = process.env.LOOKUP_API_KEY;

    if (!number) {
      return res.status(400).json({ status: "error", message: "Phone number is required." });
    }

    if (!apiKey) {
      console.error("LOOKUP_API_KEY is not set in environment variables.");
      return res.status(500).json({ status: "error", message: "Server configuration error. API Key missing." });
    }

    try {
      const apiUrl = `https://api.lookupnow.top/api/v1/query.php?key=${apiKey}&number=${number}`;
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`External API responded with status: ${response.status}`);
      }
      
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Lookup API Error:", error);
      res.status(500).json({ status: "error", message: "Failed to fetch data from intelligence node." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
