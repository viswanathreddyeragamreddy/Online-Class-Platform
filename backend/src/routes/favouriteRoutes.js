const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  addFavourite,
  removeFavourite,
  getMyFavourites
} = require("../controllers/favouriteController");

router.post(
  "/:courseId",
  authMiddleware,
  roleMiddleware("student"),
  addFavourite
);

router.delete(
  "/:courseId",
  authMiddleware,
  roleMiddleware("student"),
  removeFavourite
);

router.get(
  "/my",
  authMiddleware,
  roleMiddleware("student"),
  getMyFavourites
);

module.exports = router;
