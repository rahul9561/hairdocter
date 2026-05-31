import Blog from "../models/Blog.js";



// CREATE BLOG
export const createBlog = async (
  req,
  res
) => {
  try {
    const {
      title,
      description,
      image,
      author,
      category,
    } = req.body;

    const blog = await Blog.create({
      title,
      description,
      image,
      author,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Blog Created",
      blog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ALL BLOGS
export const getBlogs = async (
  req,
  res
) => {
  try {
    const blogs = await Blog.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET SINGLE BLOG
export const getSingleBlog = async (
  req,
  res
) => {
  try {
    const blog = await Blog.findById(
      req.params.id
    );

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// UPDATE BLOG
export const updateBlog = async (
  req,
  res
) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog Updated",
      blog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE BLOG
export const deleteBlog = async (
  req,
  res
) => {
  try {
    const blog = await Blog.findByIdAndDelete(
      req.params.id
    );

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};