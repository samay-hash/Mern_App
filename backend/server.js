const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const MONGODB_URI = "mongodb://localhost:27017/auth-app";

mongoose.connect(MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));


const subscribeSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: String,
  subscribedAt: { type: Date, default: Date.now },
});

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
});

const Subscriber = mongoose.model("Subscriber", subscribeSchema);
const Contact = mongoose.model("Contact", contactSchema);

app.get("/api/createdb", async (req, res) => {
  try {
    const testSubscriber = new Subscriber({
      email: "test@example.com",
      name: "Test User",
    });

    await testSubscriber.save();
    await Subscriber.deleteOne({ email: "test@example.com" });

    res.json({
      success: true,
      message: "Database created successfully",
    });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

app.get("/api/test", (req, res) => {
  res.json({
    message: "Explore Our Mongo Code",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/stats", async (req, res) => {
  try {
    const subscribers = await Subscriber.countDocuments();
    const totalContacts = await Contact.countDocuments();

    res.json({
      subscribers,
      totalContacts,
      serverStatus: "online",
      database: "MongoDB",
    });
  } catch {
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});

app.post("/api/subscribe", async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email) return res.status(400).json({ message: "Email is required" });

    const existing = await Subscriber.findOne({ email });

    if (existing)
      return res.status(400).json({ message: "Email already subscribed" });

    const newSubscriber = new Subscriber({ email, name: name || "" });
    await newSubscriber.save();

    res.json({
      success: true,
      message: "Successfully subscribed to newsletter!",
    });
  } catch {
    res.status(500).json({ message: "Subscription failed" });
  }
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!email || !message)
      return res
        .status(400)
        .json({ message: "Email and message are required" });

    const newContact = new Contact({ name: name || "", email, message });
    await newContact.save();

    res.json({
      success: true,
      message: "Thank you for your message! We will get back to you soon.",
    });
  } catch {
    res.status(500).json({ message: "Failed to send message" });
  }
});

app.get("/api/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: "failed to fetch contacts" });
  }
});


app.listen(5000, () => console.log("Server running on http://localhost:5000"));


