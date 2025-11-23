const express = require("express");
const Application = require("../models/Application");
const University = require("../models/University");
const { body, validationResult } = require("express-validator");
const auth = require("../middleware/auth");

const router = express.Router();

// @route   POST /api/applications
// @desc    Submit new application
// @access  Public
router.post(
  "/",
  [
    body("personalInfo.firstName")
      .notEmpty()
      .withMessage("First name is required"),
    body("personalInfo.lastName")
      .notEmpty()
      .withMessage("Last name is required"),
    body("personalInfo.email").isEmail().withMessage("Valid email is required"),
    body("personalInfo.phone")
      .notEmpty()
      .withMessage("Phone number is required"),
    body("academicInfo.highestEducation")
      .notEmpty()
      .withMessage("Education level is required"),
    body("applicationDetails.university")
      .notEmpty()
      .withMessage("University selection is required"),
    body("applicationDetails.program")
      .notEmpty()
      .withMessage("Program selection is required"),
    body("applicationDetails.motivation")
      .notEmpty()
      .withMessage("Motivation letter is required"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      // Check if university exists
      const university = await University.findById(
        req.body.applicationDetails.university
      );
      if (!university) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid university selection" });
      }

      const application = new Application(req.body);
      await application.save();

      // Send confirmation email (implement email service)
      // await sendApplicationConfirmation(application);

      res.status(201).json({
        success: true,
        data: application,
        message:
          "Application submitted successfully! You will receive a confirmation email shortly.",
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
);

// @route   GET /api/applications
// @desc    Get all applications (admin/counselor only)
// @access  Private
router.get("/", [auth], async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      university,
      intake,
      year,
      search,
    } = req.query;

    // Build filter
    const filter = {};

    if (status) filter.status = status;
    if (university) filter["applicationDetails.university"] = university;
    if (intake) filter["applicationDetails.intake"] = intake;
    if (year) filter["applicationDetails.year"] = year;

    if (search) {
      filter.$or = [
        { "personalInfo.firstName": new RegExp(search, "i") },
        { "personalInfo.lastName": new RegExp(search, "i") },
        { "personalInfo.email": new RegExp(search, "i") },
      ];
    }

    // Counselors can only see their assigned applications
    if (req.user.role === "counselor") {
      filter.assignedCounselor = req.user.id;
    }

    const applications = await Application.find(filter)
      .populate("applicationDetails.university", "name city")
      .populate("assignedCounselor", "name email")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Application.countDocuments(filter);

    res.json({
      success: true,
      data: applications,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   GET /api/applications/:id
// @desc    Get single application
// @access  Private
router.get("/:id", [auth], async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate("applicationDetails.university")
      .populate("assignedCounselor", "name email phone");

    if (!application) {
      return res
        .status(404)
        .json({ success: false, message: "Application not found" });
    }

    // Check access permissions
    if (
      req.user.role === "counselor" &&
      application.assignedCounselor?._id.toString() !== req.user.id
    ) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    res.json({ success: true, data: application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   PUT /api/applications/:id
// @desc    Update application status
// @access  Private
router.put("/:id", [auth], async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res
        .status(404)
        .json({ success: false, message: "Application not found" });
    }

    // Check permissions
    if (
      req.user.role === "counselor" &&
      application.assignedCounselor?._id.toString() !== req.user.id
    ) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    // Add note if status is being updated
    if (req.body.status && req.body.status !== application.status) {
      application.notes.push({
        message: `Status changed from ${application.status} to ${req.body.status}`,
        addedBy: req.user.name,
      });
    }

    // Update application
    Object.assign(application, req.body);
    await application.save();

    res.json({ success: true, data: application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   POST /api/applications/:id/notes
// @desc    Add note to application
// @access  Private
router.post("/:id/notes", [auth], async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res
        .status(404)
        .json({ success: false, message: "Application not found" });
    }

    // Check permissions
    if (
      req.user.role === "counselor" &&
      application.assignedCounselor?._id.toString() !== req.user.id
    ) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    application.notes.push({
      message: req.body.message,
      addedBy: req.user.name,
    });

    await application.save();

    res.json({ success: true, data: application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   GET /api/applications/stats/summary
// @desc    Get application statistics
// @access  Private (Admin only)
router.get("/stats/summary", [auth], async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const stats = await Application.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const totalApplications = await Application.countDocuments();
    const recentApplications = await Application.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
    });

    res.json({
      success: true,
      data: {
        total: totalApplications,
        recent: recentApplications,
        byStatus: stats,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;

