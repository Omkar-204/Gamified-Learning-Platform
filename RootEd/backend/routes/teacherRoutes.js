import express from 'express';
import mongoose from 'mongoose'; // Import mongoose to check for valid IDs
import Content from '../models/content.js';
import User from '../models/user.js';

const router = express.Router();

// --- ROUTE TO UPLOAD NEW CONTENT ---
// This will be called from the teacher's dashboard
router.post('/upload-content', async (req, res) => {
  try {
    const { title, description, subject, grade, fileUrl, teacherId } = req.body;

    // --- NEW: Validate the teacher's ID format ---
    if (!mongoose.Types.ObjectId.isValid(teacherId)) {
      return res.status(400).json({ message: 'Invalid teacher ID format provided.' });
    }

    // Check if the user exists and is actually a teacher
    const teacher = await User.findById(teacherId);
    if (!teacher) {
        return res.status(404).json({ message: 'Teacher not found with the provided ID.'});
    }
    if (teacher.role !== 'teacher') {
      return res.status(403).json({ message: 'Forbidden: Only teachers can upload content.' });
    }

    const newContent = new Content({
      title,
      description,
      subject,
      grade,
      fileUrl,
      uploadedBy: teacherId,
      isApproved: false, // Content is unapproved by default
    });

    await newContent.save();

    res.status(201).json({ message: 'Content uploaded successfully and is awaiting admin approval.' });

  } catch (error) {
    // --- NEW: More specific error handling ---
    console.error('--- CONTENT UPLOAD ERROR ---', error);

    // If the error is a Mongoose validation error (e.g., wrong subject), send a detailed message
    if (error.name === 'ValidationError') {
        return res.status(400).json({ message: 'Content validation failed', details: error.message });
    }

    // For any other unexpected errors
    res.status(500).json({ message: 'Server error during content upload.' });
  }
});

export { router as teacherRoutes };

