import express from 'express';
import Content from '../models/content.js';

const router = express.Router();

// --- GET ALL APPROVED CONTENT ---
// This endpoint will be called by the student dashboard to get the lesson list
router.get('/approved-content', async (req, res) => {
  try {
    // Find all content where isApproved is true and populate the teacher's name
    const approvedContent = await Content.find({ isApproved: true })
      .populate('uploadedBy', 'fullName'); // Fetches the teacher's full name
      
    res.json(approvedContent);
  } catch (error) {
    console.error("--- FETCH APPROVED CONTENT ERROR ---", error);
    res.status(500).json({ message: "Server error fetching content." });
  }
});

export { router as studentRoutes };
