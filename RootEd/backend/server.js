import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

// Import all route handlers
import { authRoutes } from './routes/authRoutes.js';
import { adminRoutes } from './routes/adminRoutes.js';
import { teacherRoutes } from './routes/teacherRoutes.js';
import { studentRoutes } from './routes/studentRoutes.js'; // <-- ADDED

// --- Initial Setup ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
app.use(cors());
app.use(express.json());

// --- Database Connection ---
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// --- API Routes ---
// Any URL starting with /api/auth will be handled by authRoutes
app.use('/api/auth', authRoutes);

// Any URL starting with /api/admin will be handled by adminRoutes
app.use('/api/admin', adminRoutes);

// Any URL starting with /api/teacher will be handled by teacherRoutes
app.use('/api/teacher', teacherRoutes);

// Any URL starting with /api/student will be handled by studentRoutes
app.use('/api/student', studentRoutes); // <-- ADDED

// --- Start Server ---
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

