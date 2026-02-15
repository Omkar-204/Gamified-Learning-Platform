import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userID: { type: String, required: true, unique: true },
  fullName: { type: String, required: true, trim: true },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    unique: true,
    sparse: true, 
  },
  phone: {
    type: String,
    trim: true,
    unique: true,
    sparse: true,
  },
  password: { type: String, required: true },
  role: {
    type: String,
    required: true,
    enum: ["student", "teacher", "admin"],
  },
  school: { type: String },
  grade: { type: String },
  subjects: { type: String, trim: true }, // ADDED: To store teacher's subjects
  language: { type: String, default: "English" },
  isVerified: { type: Boolean, default: false },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;

