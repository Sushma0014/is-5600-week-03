// Import Express
const express = require("express");
const app = express();

// Parse JSON request bodies
app.use(express.json());

// Dummy data
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Sushma" }
];

const messages = [];

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Chat API!" });
});

// ✅ Users route
app.get("/users", (req, res) => {
  res.json(users);
});

// Messages routes
app.get("/messages", (req, res) => {
  res.json(messages);
});

app.post("/messages", (req, res) => {
  const { user, text } = req.body;
  if (!user || !text) {
    return res.status(400).json({ error: "User and text are required." });
  }

  const newMessage = { user, text, timestamp: new Date().toISOString() };
  messages.push(newMessage);
  res.status(201).json({ message: "Message added successfully!" });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Chat API running on http://localhost:${PORT}`));
