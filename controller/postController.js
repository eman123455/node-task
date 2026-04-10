import {
  getPosts,
  getMyPosts as getMyPostsModel,
  createPost,
  updatePost,
  deletePost,
} from "../models/postModel.js";

export const readPosts = async (req, res) => {
  const posts = await getPosts();
  res.json({ data: posts });
};

export const addPost = async (req, res) => {
  const newPost = await createPost(req.body, req.decoded.id);
  res.status(201).json({ message: "post added successfully", data: newPost });
};

export const editPost = async (req, res) => {
  const id = req.params.id;
  const userId = req.decoded.id;
  try {
    await updatePost(id, req.body, userId);
    res.status(200).json({ message: "post updated successfully" });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

export const removePost = async (req, res) => {
  const id = req.params.id;
  const userId = req.decoded.id;
  try {
    await deletePost(id, userId);
    res.status(200).json({ message: "post deleted successfully" });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

export const getMyPosts = async (req, res) => {
  const userId = req.decoded.id;
  const posts = await getMyPostsModel(userId);
  res.json({ data: posts });
};
