// imports
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/ecom_db")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

// Contact schema
const Contact = mongoose.model("Contact", {
  name: String,
  email: String,
  message: String
});

// Contact route
app.post("/api/contact", async (req, res) => {
  console.log("📩 Received:", req.body);
  try {
    const data = new Contact(req.body);
    await data.save();
    res.json({ message: "Saved ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// 🔐 REGISTER
app.post("/api/register", async (req, res) => {
  console.log("🆕 Register:", req.body);

  try {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "User registered ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔓 LOGIN
app.post("/api/login", async (req, res) => {
  console.log("🔑 Login:", req.body);

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, password });

    if (user) {
      res.json({ message: "Login successful ✅" });
    } else {
      res.status(401).json({ message: "Invalid credentials ❌" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ ADD THESE BELOW
// Register & Login APIs here

app.listen(4000, () => console.log("🚀 Server running on 4000"));