import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userBlog",
      required: true,
    },
    credetedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);
export default mongoose.model("Blog", blogSchema);
