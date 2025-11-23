const express = require("express");
const User = require("../models/User");
const University = require("../models/University");
const Application = require("../models/Application");
const Contact = require("../models/Contact");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");
const auth = require("../middleware/auth");

const router = express.Router();

// @route   POST /api/admin/login
// @desc    Admin login
// @access  Public
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const { email, password } = req.body;

      // Check if user exists
      const user = await User.findOne({
        email,
        role: { $in: ["admin", "counselor"] },
      });
      if (!user) {
        return res
          .status(401)
          .json({ success: false, message: "Invalid credentials" });
      }

      // Check password
      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res
          .status(401)
          .json({ success: false, message: "Invalid credentials" });
      }

      // Update last login
      user.lastLogin = new Date();
      await user.save();

      // Generate JWT token
      const token = jwt.sign(
        {
          userId: user._id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          profile: user.profile,
        },
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
);

// @route   GET /api/admin/dashboard
// @desc    Get dashboard statistics
// @access  Private
router.get("/dashboard", [auth], async (req, res) => {
  try {
    const [
      totalUniversities,
      activeApplications,
      newContacts,
      pendingApplications,
      recentApplications,
      recentContacts,
    ] = await Promise.all([
      University.countDocuments({ isActive: true }),
      Application.countDocuments({
        status: { $in: ["Submitted", "Under Review"] },
      }),
      Contact.countDocuments({ status: "New" }),
      Application.countDocuments({ status: "Documents Required" }),
      Application.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
      }),
      Contact.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
      }),
    ]);

    // Get applications by status
    const applicationStats = await Application.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    // Get contacts by subject
    const contactStats = await Contact.aggregate([
      { $group: { _id: "$subject", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    // Get recent applications
    const recentApps = await Application.find()
      .populate("applicationDetails.university", "name city")
      .sort({ createdAt: -1 })
      .limit(5)
      .select("personalInfo applicationDetails status createdAt");

    res.json({
      success: true,
      data: {
        overview: {
          totalUniversities,
          activeApplications,
          newContacts,
          pendingApplications,
        },
        recent: {
          applications: recentApplications,
          contacts: recentContacts,
        },
        charts: {
          applicationsByStatus: applicationStats,
          contactsBySubject: contactStats,
        },
        recentApplications: recentApps,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private (Admin only)
router.get("/users", [auth], async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const users = await User.find().select("-password").sort({ createdAt: -1 });

    res.json({ success: true, data: users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   POST /api/admin/users
// @desc    Create new user
// @access  Private (Admin only)
router.post(
  "/users",
  [
    auth,
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("role").isIn(["admin", "counselor"]).withMessage("Invalid role"),
  ],
  async (req, res) => {
    try {
      if (req.user.role !== "admin") {
        return res
          .status(403)
          .json({ success: false, message: "Access denied" });
      }

      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const user = new User(req.body);
      await user.save();

      res.status(201).json({ success: true, data: user });
    } catch (error) {
      console.error(error);
      if (error.code === 11000) {
        return res
          .status(400)
          .json({ success: false, message: "Email already exists" });
      }
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
);

// @route   PUT /api/admin/users/:id
// @desc    Update user
// @access  Private (Admin only)
router.put("/users/:id", [auth], async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.json({ success: true, data: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   DELETE /api/admin/users/:id
// @desc    Delete user
// @access  Private (Admin only)
router.delete("/users/:id", [auth], async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    // Prevent admin from deleting themselves
    if (req.params.id === req.user.userId) {
      return res
        .status(400)
        .json({ success: false, message: "Cannot delete your own account" });
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   POST /api/admin/seed-data
// @desc    Seed initial data
// @access  Private (Admin only)
router.post("/seed-data", [auth], async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    // Seed universities
    const universities = [
      {
        name: "Tambov State University",
        shortName: "TSU",
        category: "Engineering",
        logo: "TJ",
        color: "#8b5cf6",
        city: "Tambov",
        region: "Tambov Oblast",
        established: 1918,
        description:
          "A leading technical university in Central Russia offering world-class engineering programs.",
        programs: [
          {
            name: "Computer Science",
            duration: "4 years",
            degree: "Bachelor",
            language: "Russian/English",
            requirements: ["High school diploma", "Mathematics proficiency"],
          },
        ],
        ranking: { national: 45, international: 1200 },
        studentCount: { total: 15000, international: 800 },
        tuitionFee: { min: 2000, max: 3500, currency: "USD" },
        admissionRequirements: {
          education: "High school diploma",
          language: "IELTS 6.0 or equivalent",
          documents: [
            "Passport",
            "Diploma",
            "Transcripts",
            "Medical certificate",
          ],
          deadlines: { fall: "July 15", spring: "December 15" },
        },
        contact: {
          website: "https://tsu.tmb.ru",
          email: "international@tsu.tmb.ru",
          phone: "+7 (4752) 72-34-34",
          address: "Tambov, Sovetskaya Street, 106",
        },
        featured: true,
      },
    ];

    // Create admin user if not exists
    const adminExists = await User.findOne({ role: "admin" });
    if (!adminExists) {
      const adminUser = new User({
        name: "System Administrator",
        email: process.env.ADMIN_EMAIL || "admin@edurussia.ru",
        password: process.env.ADMIN_PASSWORD || "admin123",
        role: "admin",
        profile: {
          phone: "+7 (812) 245-66-55",
          department: "Administration",
          bio: "System Administrator for Study in Russia platform",
        },
      });
      await adminUser.save();
    }

    // Insert universities if they don't exist
    for (const uni of universities) {
      const exists = await University.findOne({ name: uni.name });
      if (!exists) {
        await University.create(uni);
      }
    }

    res.json({ success: true, message: "Seed data created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;

