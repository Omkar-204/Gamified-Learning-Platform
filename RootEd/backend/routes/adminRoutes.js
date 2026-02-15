import express from 'express';
import User from '../models/user.js'; // <-- THE FIX IS HERE
import Content from '../models/content.js';

const router = express.Router();

// --- USER VERIFICATION ROUTES ---

// Get all unverified users
router.get('/unverified-users', async (req, res) => {
  try {
    const users = await User.find({ isVerified: false });
    res.json(users);
  } catch (error) {
    console.error('--- FETCH UNVERIFIED USERS ERROR ---', error);
    res.status(500).json({ message: 'Server error fetching unverified users.' });
  }
});

// Verify a specific user
router.post('/verify-user/:userId', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isVerified: true },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json({ message: `User ${user.fullName} has been successfully verified.` });
  } catch (error) {
    console.error('--- VERIFY USER ERROR ---', error);
    res.status(500).json({ message: 'Server error verifying user.' });
  }
});


// --- CONTENT APPROVAL ROUTES ---

// Get all unapproved content
router.get('/unapproved-content', async (req, res) => {
  try {
    const unapprovedContent = await Content.find({ isApproved: false }).populate('uploadedBy', 'fullName role');
    res.json(unapprovedContent);
  } catch (error) {
    console.error('--- FETCH UNAPPROVED CONTENT ERROR ---', error);
    res.status(500).json({ message: 'Server error fetching unapproved content.' });
  }
});

// Approve a specific piece of content
router.post('/approve-content/:contentId', async (req, res) => {
  try {
    const content = await Content.findByIdAndUpdate(
      req.params.contentId,
      { isApproved: true },
      { new: true }
    );
    if (!content) {
      return res.status(404).json({ message: 'Content not found.' });
    }
    res.json({ message: `Content "${content.title}" has been successfully approved.` });
  } catch (error) {
    console.error('--- APPROVE CONTENT ERROR ---', error);
    res.status(500).json({ message: 'Server error approving content.' });
  }
});

export { router as adminRoutes };

