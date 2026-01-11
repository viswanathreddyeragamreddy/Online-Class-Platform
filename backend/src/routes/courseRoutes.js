const express = require("express");
const { body } = require("express-validator");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse
} = require("../controllers/courseController");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  [
    body("title").notEmpty(),
    body("description").notEmpty(),
    body("price").isNumeric()
  ],
  createCourse
);

router.get("/", getAllCourses);

router.get("/:id", getCourseById);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateCourse
);


router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteCourse
);

module.exports = router;
