const Post = require("../models/Post");

// CREATE POST
const createPost = async (req, res) => {
  try {
    const post = await Post.create({
      ...req.body,
      author: req.user.id,
    });

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL POSTS
const getPosts = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const search = req.query.search || ""; // find the search item
    const category = req.query.category || ""; // find the category item

    const query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },

        { content: { $regex: search, $options: "i" } },
      ];
    }

    if (category) {
      query.category = category;
    }

    const posts = await Post.find(query)
      .populate("author", "name username avatar")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPosts = await Post.countDocuments(query);

    res.status(200).json({
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalPosts / limit),
        totalPosts,
        postsPerPage: limit,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE POST BY ID
const getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "name username avatar",
    );

    if (!post) {
      return res.status(404).json({ message: "Post not found!" });
    }

    res.status(200).json({ post });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE POST
const updatePost = async (req, res) => {
  try {
    const { title, content, image, category } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found!" });
    }

    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "You can only modify your own posts!" });
    }

    if (title) post.title = title;
    if (content) post.content = content;
    if (category) post.category = category;
    if (image) post.image = image;

    await post.save();

    res.status(200).json({
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE POST
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found!" });
    }

    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "You can only delete your own posts!" });
    }

    await post.deleteOne();

    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CLEAR POSTS
const clearPosts = async (req, res) => {
  try {
    const result = await Post.deleteMany({});

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "No posts found!" });
    }

    res.status(200).json({ message: "Posts cleared successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LIKE / UNLIKE POST
const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found!" });
    }

    const alreadyLiked = post.likes.includes(req.user.id);

    if (alreadyLiked) {
      post.likes.pull(req.user.id);

      await post.save();

      return res.status(200).json({
        message: "Post disliked successfully",
        likes: post.likes.length,
      });
    }

    post.likes.push(req.user.id);
    await post.save();

    res.status(200).json({
      message: "Post liked successfully",
      likes: post.likes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DISLIKE / UNDO
const toggleDislike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found!" });
    }

    const alreadyDisliked = post.dislikes.includes(req.user.id);

    if (alreadyDisliked) {
      post.dislikes.pull(req.user.id);

      await post.save();

      return res.status(200).json({
        message: "Post disliked successfully",
        dislikes: post.dislikes.length,
      });
    }

    post.dislikes.push(req.user.id);
    await post.save();

    res.status(200).json({
      message: "Post unliked successfully",
      dislikes: post.dislikes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  clearPosts,
  toggleLike,
  toggleDislike,
};
