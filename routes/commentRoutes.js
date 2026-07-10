const router = require("express").Router();
const authMiddleware = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const {
  createComment,
  getComments,
  updateComment,
  deleteComment,
  clearComments,
} = require("../controllers/commentController");

router.post("/:id", authMiddleware, createComment);

router.get("/:id", authMiddleware, getComments);

router.put("/:id", authMiddleware, updateComment);

router.delete("/:id", authMiddleware, deleteComment);

router.delete("/:id/all", authMiddleware, adminOnly, clearComments);

module.exports = router;
