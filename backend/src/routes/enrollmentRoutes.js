const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  enrollCourse,
  getMyEnrollments
} = require("../controllers/enrollmentController");

router.post(
  "/:courseId",
  authMiddleware,
  roleMiddleware("student"),
  enrollCourse
);

router.get(
  "/my",
  authMiddleware,
  roleMiddleware("student"),
  getMyEnrollments
);

module.exports = router;
