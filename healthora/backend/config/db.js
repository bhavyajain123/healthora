const mongoose = require("mongoose");

const RETRY_MS = 10000;

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected");
});

// Keeps trying instead of stopping the server, so that a paused database or a
// changed setting does not take the AI chat and the videos down with it.
const connectDB = async () => {
  for (;;) {
    try {
      const connection = await mongoose.connect(process.env.MONGO_URI || "", {
        serverSelectionTimeoutMS: 10000,
      });

      console.log(`MongoDB connected: ${connection.connection.host}`);
      return;
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
      await new Promise((resolve) => setTimeout(resolve, RETRY_MS));
    }
  }
};

module.exports = connectDB;
