import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/connectdb.js";
import web from "./routes/web.js";
import path from "path";

// Load environment variables
dotenv.config();

const app = express(); // ⚡ yahan pehle likho
const port = process.env.PORT || 3000;

// Serve static files (Bootstrap, CSS, JS)
app.use(express.static(path.join(process.cwd(), "public")));

// Middleware
app.use(express.urlencoded({ extended: true }));

// Set view engine
app.set("view engine", "ejs");

// Database connection
connectDB();

// Routes
app.use("/student", web);

// Home redirect
app.get("/", (req, res) => {
  res.redirect("/student");
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
