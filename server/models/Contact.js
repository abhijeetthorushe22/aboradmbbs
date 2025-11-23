const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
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
    country: {
      type: String,
      required: [true, "Country is required"],
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      enum: [
        "General Inquiry",
        "Admission Process",
        "Scholarship Information",
        "Document Requirements",
        "Visa Information",
        "Other",
      ],
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      maxlength: 1000,
    },
    university: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "University",
    },
    program: String,
    intake: String,
    status: {
      type: String,
      enum: ["New", "In Progress", "Resolved", "Closed"],
      default: "New",
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Urgent"],
      default: "Medium",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    responses: [
      {
        message: String,
        respondedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        respondedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    tags: [String],
    source: {
      type: String,
      enum: [
        "Website",
        "Email",
        "Phone",
        "WhatsApp",
        "Social Media",
        "Referral",
      ],
      default: "Website",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Contact", contactSchema);

