import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/user.js'; // <-- THE FIX IS HERE (removed curly braces)
import { generateUserID } from './utils/generateuserid.js';

// --- Setup ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

const MONGO_URI = process.env.MONGO_URI;

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB Connected for seeding...");

    // Clear existing users
    await User.deleteMany({});
    console.log("🧹 Existing users cleared.");

    // Create Admin
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = new User({
      fullName: 'Admin User',
      email: 'admin@root-ed.io',
      password: adminPassword,
      role: 'admin',
      userID: 'ADMIN-001',
      isVerified: true,
    });

    // Create Teacher
    const teacherPassword = await bcrypt.hash('teacher123', 10);
    const teacher = new User({
      fullName: 'Teacher User',
      email: 'teacher@root-ed.io',
      password: teacherPassword,
      role: 'teacher',
      school: 'Greenwood High',
      userID: 'TEA-001',
      isVerified: true,
    });

    // Create Student
    const studentPassword = await bcrypt.hash('student123', 10);
    const student = new User({
      fullName: 'Student User',
      email: 'student@root-ed.io',
      password: studentPassword,
      role: 'student',
      school: 'Greenwood High',
      grade: '6',
      userID: 'STU-001',
      isVerified: true,
    });

    await User.insertMany([admin, teacher, student]);
    console.log("🌱 Database seeded successfully with 3 users!");

  } catch (err) {
    console.error("❌ Seeding failed:", err);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 MongoDB disconnected.");
  }
};

seedDB();

