const express = require("express");
const Contact = require("../models/Contact");
const { body, validationResult } = require("express-validator");
const auth = require("../middleware/auth");

const router = express.Router();

// @route   POST /api/contacts
// @desc    Submit contact form
// @access  Public
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("phone").notEmpty().withMessage("Phone number is required"),
    body("country").notEmpty().withMessage("Country is required"),
    body("subject").notEmpty().withMessage("Subject is required"),
    body("message")
      .notEmpty()
      .withMessage("Message is required")
      .isLength({ max: 1000 })
      .withMessage("Message too long"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const contact = new Contact(req.body);
      await contact.save();

      // Send notification email to admin (implement email service)
      // await sendContactNotification(contact);

      res.status(201).json({
        success: true,
        message:
          "Your message has been sent successfully! We will get back to you soon.",
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
);

// @route   GET /api/contacts
// @desc    Get all contact messages (admin/counselor only)
// @access  Private
router.get("/", [auth], async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      priority,
      subject,
      search,
      assignedTo,
    } = req.query;

    // Build filter
    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (subject) filter.subject = subject;
    if (assignedTo) filter.assignedTo = assignedTo;

    if (search) {
      filter.$or = [
        { name: new RegExp(search, "i") },
        { email: new RegExp(search, "i") },
        { message: new RegExp(search, "i") },
      ];
    }

    // Counselors can only see their assigned contacts
    if (req.user.role === "counselor") {
      filter.assignedTo = req.user.id;
    }

    const contacts = await Contact.find(filter)
      .populate("assignedTo", "name email")
      .populate("university", "name")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Contact.countDocuments(filter);

    res.json({
      success: true,
      data: contacts,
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

// @route   GET /api/contacts/:id
// @desc    Get single contact message
// @access  Private
router.get("/:id", [auth], async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)
      .populate("assignedTo", "name email phone")
      .populate("university", "name city")
      .populate("responses.respondedBy", "name");

    if (!contact) {
      return res
        .status(404)
        .json({ success: false, message: "Contact not found" });
    }

    // Check access permissions
    if (
      req.user.role === "counselor" &&
      contact.assignedTo?._id.toString() !== req.user.id
    ) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    res.json({ success: true, data: contact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   PUT /api/contacts/:id
// @desc    Update contact message
// @access  Private
router.put("/:id", [auth], async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res
        .status(404)
        .json({ success: false, message: "Contact not found" });
    }

    // Check permissions
    if (
      req.user.role === "counselor" &&
      contact.assignedTo?._id.toString() !== req.user.id
    ) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    Object.assign(contact, req.body);
    await contact.save();

    res.json({ success: true, data: contact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   POST /api/contacts/:id/respond
// @desc    Add response to contact message
// @access  Private
router.post("/:id/respond", [auth], async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res
        .status(404)
        .json({ success: false, message: "Contact not found" });
    }

    // Check permissions
    if (
      req.user.role === "counselor" &&
      contact.assignedTo?._id.toString() !== req.user.id
    ) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    contact.responses.push({
      message: req.body.message,
      respondedBy: req.user.id,
    });

    // Update status if not already resolved
    if (contact.status !== "Resolved") {
      contact.status = "In Progress";
    }

    await contact.save();

    // Send response email to contact (implement email service)
    // await sendContactResponse(contact, req.body.message);

    res.json({ success: true, data: contact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// @route   GET /api/contacts/stats/summary
// @desc    Get contact statistics
// @access  Private (Admin only)
router.get("/stats/summary", [auth], async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const stats = await Contact.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const priorityStats = await Contact.aggregate([
      {
        $group: {
          _id: "$priority",
          count: { $sum: 1 },
        },
      },
    ]);

    const subjectStats = await Contact.aggregate([
      {
        $group: {
          _id: "$subject",
          count: { $sum: 1 },
        },
      },
    ]);

    const totalContacts = await Contact.countDocuments();
    const recentContacts = await Contact.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    });

    res.json({
      success: true,
      data: {
        total: totalContacts,
        recent: recentContacts,
        byStatus: stats,
        byPriority: priorityStats,
        bySubject: subjectStats,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;

