import mongoose from "mongoose";

const contentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
  },
  subject: {
    type: String,
    required: true,
    enum: ["Mathematics", "Science"],
  },
  grade: {
    type: Number,
    required: true,
  },
  // This links the content to the teacher who uploaded it
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // This must match the model name in user.js
    required: true,
  },
  // This will store the URL to the file (e.g., PDF, video link)
  fileUrl: {
    type: String,
    required: true,
  },
  isApproved: {
    type: Boolean,
    default: false, // All content must be approved by an admin
  },
}, { timestamps: true });

const Content = mongoose.model("Content", contentSchema);

export default Content;

