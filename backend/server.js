const express    = require("express");
const mongoose   = require("mongoose");
const bodyParser = require("body-parser");
const cors       = require("cors");
const bcrypt     = require("bcryptjs");

const app = express();

// ── Middleware ─────────────────────────────────────────────
app.use(cors({ origin: "*" }));
app.use(bodyParser.json());
app.use(express.static("public"));

// ── MongoDB ────────────────────────────────────────────────
mongoose.connect("mongodb://127.0.0.1:27017/agroAI")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.error("MongoDB error:", err));

// ── Schema ─────────────────────────────────────────────────
const UserSchema = new mongoose.Schema({
  name:     { type: String, trim: true },
  username: { type: String, required: true, unique: true, lowercase: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }
});
const User = mongoose.model("User", UserSchema);

// ── POST /signup ───────────────────────────────────────────
app.post("/signup", async (req, res) => {
  try {
    const { name, username, email, password } = req.body;

    if (!username || !email || !password)
      return res.status(400).json({ message: "All fields are required." });

    const existsUser  = await User.findOne({ username: username.toLowerCase() });
    if (existsUser)
      return res.status(409).json({ message: "Username already taken." });

    const existsEmail = await User.findOne({ email: email.toLowerCase() });
    if (existsEmail)
      return res.status(409).json({ message: "Email already registered." });

    const hashed = await bcrypt.hash(password, 10);
    await new User({ name, username, email, password: hashed }).save();

    res.json({ message: "Signup success" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// ── POST /login  (accepts email + password) ────────────────
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ success: false, message: "Email and password required." });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.json({ success: false });

    const match = await bcrypt.compare(password, user.password);
    if (!match)  return res.json({ success: false });

    // Return the display name / username so the dashboard can greet them
    res.json({ success: true, username: user.name || user.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error." });
  }
});

// ── Start ──────────────────────────────────────────────────
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000 🚀");
});