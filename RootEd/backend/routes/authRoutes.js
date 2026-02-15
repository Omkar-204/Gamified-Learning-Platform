import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/user.js';
import { generateUserID } from '../utils/generateuserid.js';

const router = express.Router();

// --- Register Route ---
router.post("/register", async (req, res) => {
  try {
    // ADDED `subjects` to the data we receive
    const { fullName, email, phone, password, role, school, grade, language, subjects } = req.body;

    const query = [];
    if (email) query.push({ email });
    if (phone) query.push({ phone });

    if (query.length > 0) {
      const existingUser = await User.findOne({ $or: query });
      if (existingUser) {
        return res.status(400).json({ message: "User with this email or phone already exists" });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userID = generateUserID(role);

    const newUser = new User({
      fullName,
      email: email || null,
      phone: phone || null,
      password: hashedPassword,
      role,
      school,
      grade,
      language,
      subjects, // ADDED: Save the subjects to the new user
      userID,
    });

    await newUser.save();
    res.status(201).json({ message: "Registration successful. Awaiting admin verification.", userID });
  } catch (error) {
    console.error("--- REGISTRATION ERROR ---");
    console.error("Request Body:", req.body);
    console.error("Error Details:", error);
    console.error("--- END REGISTRATION ERROR ---");
    res.status(500).json({ message: "Server error during registration." });
  }
});

// --- Login Route (No changes needed here) ---
router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body;
    const user = await User.findOne({
      $or: [{ email: identifier }, { phone: identifier }, { userID: identifier }]
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    if (!user.isVerified) {
      return res.status(403).json({ message: "Your account is awaiting admin verification. Please check back later." });
    }

    res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export { router as authRoutes };

