import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/connectdb.js";
import web from "./routes/web.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// __dirname setup for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // Static files

// ✅ View engine setup (Vercel-friendly)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // Absolute path to views folder

// Database connect
connectDB();

// Routes
app.use("/student", web);

// Home redirect
app.get("/", (req, res) => {
  res.redirect("/student");
});

// 404 handler (optional but recommended)
app.use((req, res) => {
  res.status(404).send("Page not found");
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
