import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
    },

    skills: [
      {
        type: String,
      },
    ],

    experience: {
      type: Number,
      default: 0,
    },

    stage: {
      type: String,
      enum: [
        "Applied",
        "Screening",
        "Interview",
        "Offer",
        "Hired",
      ],
      default: "Applied",
    },

    resumeText: {
      type: String,
      default: "",
    },

    aiAnalysis: {
      summary: String,
      keySkills: [String],
      strengths: [String],
      weaknesses: [String],
      recommendation: String,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    notes: {
  type: String,
  default: "",
},
  },
  
  {
    timestamps: true,
  }
  
);

export default mongoose.model("Candidate", candidateSchema);