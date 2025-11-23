const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    personalInfo: {
      firstName: {
        type: String,
        required: [true, "First name is required"],
        trim: true,
      },
      lastName: {
        type: String,
        required: [true, "Last name is required"],
        trim: true,
      },
      email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true,
      },
      phone: {
        type: String,
        required: [true, "Phone number is required"],
      },
      dateOfBirth: {
        type: Date,
        required: [true, "Date of birth is required"],
      },
      nationality: {
        type: String,
        required: [true, "Nationality is required"],
      },
      gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        required: true,
      },
      passportNumber: String,
      address: {
        street: String,
        city: String,
        country: String,
        postalCode: String,
      },
    },
    academicInfo: {
      highestEducation: {
        type: String,
        required: [true, "Highest education level is required"],
      },
      currentInstitution: String,
      gpa: Number,
      languageProficiency: {
        english: {
          test: String,
          score: String,
        },
        russian: {
          test: String,
          score: String,
        },
      },
      previousDegrees: [
        {
          degree: String,
          institution: String,
          year: Number,
          gpa: Number,
        },
      ],
    },
    applicationDetails: {
      university: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "University",
        required: [true, "University selection is required"],
      },
      program: {
        type: String,
        required: [true, "Program selection is required"],
      },
      intake: {
        type: String,
        enum: ["Fall", "Spring"],
        required: true,
      },
      year: {
        type: Number,
        required: true,
      },
      scholarship: {
        type: Boolean,
        default: false,
      },
      motivation: {
        type: String,
        required: [true, "Motivation letter is required"],
      },
    },
    documents: [
      {
        name: String,
        type: String,
        url: String,
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    status: {
      type: String,
      enum: [
        "Submitted",
        "Under Review",
        "Documents Required",
        "Interview Scheduled",
        "Accepted",
        "Rejected",
        "Waitlisted",
      ],
      default: "Submitted",
    },
    notes: [
      {
        message: String,
        addedBy: String,
        addedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    assignedCounselor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Application", applicationSchema);

