const express = require("express");
const University = require("../models/University");
const { body, validationResult } = require("express-validator");
const auth = require("../middleware/auth");

const router = express.Router();

// @route   GET /api/universities
// @desc    Get all universities with filtering and pagination
// @access  Public
router.get("/", async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      city,
      search,
      featured,
      sort = "name",
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    if (category && category !== "All universities") {
      filter.category = category;
    }

    if (city) {
      filter.city = new RegExp(city, "i");
    }

    if (search) {
      filter.$text = { $search: search };
    }

    if (featured === "true") {
      filter.featured = true;
    }

    // Build sort object
    const sortObj = {};
    if (sort === "name") sortObj.name = 1;
    if (sort === "ranking") sortObj["ranking.national"] = -1;
    if (sort === "tuition") sortObj["tuitionFee.min"] = 1;

    const universities = await University.find(filter)
      .sort(sortObj)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select("-programs -admissionRequirements -images");

    const total = await University.countDocuments(filter);

    res.json({
      success: true,
      data: universities,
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

// @route   GET /api/universities/:id
// @desc    Get single university by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const university = await University.findById(req.params.id);

    if (!university) {
      return res
        .status(404)
        .json({ success: false, message: "University not found" });
    }

    res.json({ success: true, data: university });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   GET /api/universities/categories/list
// @desc    Get list of all categories
// @access  Public
router.get("/categories/list", async (req, res) => {
  try {
    const categories = await University.distinct("category");
    res.json({ success: true, data: categories });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   GET /api/universities/cities/list
// @desc    Get list of all cities
// @access  Public
router.get("/cities/list", async (req, res) => {
  try {
    const cities = await University.distinct("city");
    res.json({ success: true, data: cities });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   POST /api/universities
// @desc    Create new university
// @access  Private (Admin only)
router.post(
  "/",
  [
    auth,
    body("name").notEmpty().withMessage("University name is required"),
    body("category")
      .isIn(["Medicine", "Engineering", "Economics", "Humanities"])
      .withMessage("Invalid category"),
    body("city").notEmpty().withMessage("City is required"),
  ],
  async (req, res) => {
    try {
      // Check if user is admin
      if (req.user.role !== "admin") {
        return res
          .status(403)
          .json({ success: false, message: "Access denied" });
      }

      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const university = new University(req.body);
      await university.save();

      res.status(201).json({ success: true, data: university });
    } catch (error) {
      console.error(error);
      if (error.code === 11000) {
        return res
          .status(400)
          .json({ success: false, message: "University already exists" });
      }
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
);

// @route   PUT /api/universities/:id
// @desc    Update university
// @access  Private (Admin only)
router.put("/:id", [auth], async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const university = await University.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!university) {
      return res
        .status(404)
        .json({ success: false, message: "University not found" });
    }

    res.json({ success: true, data: university });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   DELETE /api/universities/:id
// @desc    Delete university
// @access  Private (Admin only)
router.delete("/:id", [auth], async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const university = await University.findByIdAndDelete(req.params.id);

    if (!university) {
      return res
        .status(404)
        .json({ success: false, message: "University not found" });
    }

    res.json({ success: true, message: "University deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;

