const router = require("express").Router();
const adminOnly = require("../middleware/adminMiddleware");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  clearPosts,
  toggleLike,
  toggleDislike,
} = require("../controllers/postController");

router.post("/", authMiddleware, createPost);

router.get("/", getPosts);

router.delete("/", authMiddleware, adminOnly, clearPosts);

router.get("/:id", getPost);

router.put("/:id", authMiddleware, updatePost);

router.post("/:id/like", authMiddleware, toggleLike);

router.post("/:id/dislike", authMiddleware, toggleDislike);

router.delete("/:id", authMiddleware, deletePost);

module.exports = router;
