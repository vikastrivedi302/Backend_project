import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/connectdb.js";
import web from "./routes/web.js";
import path from "path";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(process.cwd(), "public")));

// ✅ View engine setup (important for Vercel)
app.set("views", path.join(process.cwd(), "views"));
app.set("view engine", "ejs");


// Database connect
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