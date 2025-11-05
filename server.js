const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Temporary in-memory messages array
const messages = [];

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Chat API!" });
});

// Get all chat messages
app.get("/messages", (req, res) => {
  res.json(messages);
});

// Post a new message
app.post("/messages", (req, res) => {
  const { user, text } = req.body;
  if (!user || !text) {
    return res.status(400).json({ error: "User and text are required." });
  }

  const newMessage = {
    user,
    text,
    timestamp: new Date().toISOString(),
  };
  messages.push(newMessage);
  res.status(201).json({ message: "Message added successfully!" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Chat API running on http://localhost:${PORT}`));
