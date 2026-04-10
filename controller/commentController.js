import {
  getComments,
  createComment,
  updateComment,
  deleteComment,
  getMyComments 
} from "../models/commentModel.js";

export const readComments = async (req, res) => {
  const comments = await getComments();
  res.json({ data: comments });
};
export const readMyComments = async (req, res) => {
  const userId = req.decoded.id;
  try {
    const comments = await getMyComments(userId);
    res.json({ data: comments });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
export const addComment = async (req, res) => {
  const userId = req.decoded.id;
  const postId = req.body.post; 
  try {
    const newComment = await createComment(req.body, userId, postId);
    res
      .status(201)
      .json({ message: "comment added successfully", data: newComment });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const editComment = async (req, res) => {
  const id = req.params.id;
  const userId = req.decoded.id;
  try {
    await updateComment(id, req.body, userId);
    res.status(200).json({ message: "comment updated successfully" });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

export const removeComment = async (req, res) => {
  const id = req.params.id;
  const userId = req.decoded.id;
  try {
    await deleteComment(id, userId);
    res.status(200).json({ message: "comment deleted successfully" });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};
