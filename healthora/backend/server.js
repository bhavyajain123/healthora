const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const connectDB = require("./config/db");

const articleRoutes = require("./Routes/articleRoutes");
const podcastRoutes = require("./Routes/podcastRoutes");

const userRoutes = require("./Routes/userRoutes");
const adminRoutes = require("./Routes/adminRoutes");

const aiRoutes = require("./Routes/aiRoutes");

const app = express();


const PORT = process.env.PORT || 5000;

// Connect MongoDB
connectDB();

// Middlewares
app.use(cors());
// Profile photos are sent as text inside JSON.
app.use(express.json({ limit: "5mb" }));

app.use(
    "/videos",
    express.static(
        path.join(__dirname, "public", "videos")
    )
);



app.use((req, res, next) => {
    console.log("REQUEST:", req.method, req.url);
    next();
});

// Basic routes
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Healthora Backend is running successfully!",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Healthora API is working!",
  });
});

app.get("/api/users/test", (req, res) => {
    res.json({
        success: true,
        message: "User route is working!"
    });
});

// Answer at once while the database is away instead of making pages wait.
const needsDatabase = (req, res, next) => {
  if (mongoose.connection.readyState === 1) {
    return next();
  }

  res.status(503).json({
    success: false,
    message: "Database is not connected yet. Please try again in a minute.",
  });
};

app.use(
  ["/api/articles", "/api/podcasts", "/api/users", "/api/admin"],
  needsDatabase
);

// API Routes
app.use("/api/articles", articleRoutes);
app.use("/api/podcasts", podcastRoutes);
app.use("/api/ai", aiRoutes);

app.use("/api/users", userRoutes);

console.log("✅ User routes mounted");

app.use("/api/admin", adminRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// Send errors as JSON (for example a photo that is too large)
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const status = error.status || 500;

  if (status >= 500) {
    console.error("Request failed:", error.message);
  }

  res.status(status).json({
    success: false,
    message:
      status === 413
        ? "This file is too large. Please choose a smaller photo."
        : status < 500
          ? "Invalid request."
          : "Something went wrong. Please try again.",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Healthora Backend running on port ${PORT}`);
});