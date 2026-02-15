import mongoose from "mongoose";

const quizQuestionSchema = new mongoose.Schema({
  // This links the question to a piece of content
  contentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Content',
    required: true,
  },
  questionText: {
    type: String,
    required: true,
  },
  // An array of strings for the multiple-choice options
  options: [{
    type: String,
    required: true,
  }],
  // The index of the correct answer in the options array (e.g., 0, 1, 2, 3)
  correctAnswerIndex: {
    type: Number,
    required: true,
  },
  difficulty: {
    type: String,
    required: true,
    enum: ["easy", "medium", "hard"],
  },
}, { timestamps: true });

const QuizQuestion = mongoose.model("QuizQuestion", quizQuestionSchema);

export default QuizQuestion;

