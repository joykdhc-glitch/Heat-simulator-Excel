import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// In dev, serve from root directory.
// In prod (bundled in dist/), serve from the parent directory (..)
const staticPath = process.env.NODE_ENV === "production" 
  ? path.join(__dirname, "..") 
  : __dirname;

app.use(express.static(staticPath));

// Fallback all requests to index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(staticPath, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
