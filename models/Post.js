const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minLength: [5, "Title must be at least 5 characters long!"],
      maxLength: [100, "Title should not exceed 100 characters!"],
    },

    content: {
      type: String,
      required: true,
      trim: true,
      minLength: [20, "Content must be at least 20 characters long!"],
    },

    image: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      enum: ["Technology", "Programming", "Business", "Lifestyle"],
      required: true,
    },
    
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    dislikes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Post", postSchema);
