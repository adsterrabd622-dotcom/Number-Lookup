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
  
  app.get("/health", (req, res) => {
    res.json({ status: "ok", mode: process.env.NODE_ENV || "development" });
  });

  // API Route for Number Lookup
  app.get("/api/lookup", async (req, res) => {
    const { number } = req.query;
    const apiKey = process.env.LOOKUP_API_KEY || "pk_live_c9570e287b914677c17059449bb54ac213eaca52";

    if (!number) {
      return res.status(400).json({ error: "Number is required" });
    }

    try {
      const apiUrl = `https://api.lookupnow.top/api/v1/query.php?key=${apiKey}&number=${number}`;
      const response = await fetch(apiUrl);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Lookup error:", error);
      res.status(500).json({ error: "Failed to lookup number" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
      root: process.cwd(),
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
    console.log(`[SERVER] Number Lookup Engine v2.0 started successfully`);
    console.log(`[SERVER] Listening on http://0.0.0.0:${PORT}`);
    console.log(`[SERVER] Mode: ${process.env.NODE_ENV || 'development'}`);
  });
}

startServer();
