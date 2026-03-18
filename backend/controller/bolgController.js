//blogController.js

import blogSchema from "../model/blogSchema.js";

export const addBlog = async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.userId;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Can't find image",
      });
    }
    const allowTypes = ["image/jpeg", "image/png", "image/svg+xml"];
    if (!allowTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: "Invalid extension",
      });
    }

    const imgUrl = `http://localhost:8001/upload/${req.file.filename}`;

    const user = await blogSchema.create({
      title,
      description,
      image: imgUrl,
      author: userId,
    });

    return res.status(201).json({
      success: true,
      message: "Blog added successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getBlogById = async (req, res) => {
  try {
    const userId = req.params.id;

    // const user = await blogSchema.findById(userId);
    const user = await blogSchema.find({ author: userId });

    return res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllBlog = async (req, res) => {
  try {
    const user = await blogSchema.find({});

    return res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
