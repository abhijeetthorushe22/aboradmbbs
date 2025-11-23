const mongoose = require("mongoose");

const universitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "University name is required"],
      trim: true,
      unique: true,
    },
    shortName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, "University category is required"],
      enum: ["Medicine", "Engineering", "Economics", "Humanities"],
    },
    logo: {
      type: String,
      default: "🏛️",
    },
    color: {
      type: String,
      default: "#3b82f6",
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    region: {
      type: String,
      required: [true, "Region is required"],
      trim: true,
    },
    established: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    programs: [
      {
        name: String,
        duration: String,
        degree: String,
        language: String,
        requirements: [String],
      },
    ],
    ranking: {
      national: Number,
      international: Number,
    },
    studentCount: {
      total: Number,
      international: Number,
    },
    tuitionFee: {
      min: Number,
      max: Number,
      currency: {
        type: String,
        default: "USD",
      },
    },
    admissionRequirements: {
      education: String,
      language: String,
      documents: [String],
      deadlines: {
        fall: String,
        spring: String,
      },
    },
    contact: {
      website: String,
      email: String,
      phone: String,
      address: String,
    },
    images: [String],
    isActive: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search functionality
universitySchema.index({ name: "text", description: "text", city: "text" });

module.exports = mongoose.model("University", universitySchema);

