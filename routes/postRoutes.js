import {
  readPosts,
  getMyPosts,
  addPost,
  editPost,
  removePost,
} from "../controller/postController.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { validation } from "../middleware/validation.js";
import {
  createPostSchema,
  updatePostSchema,
} from "../validation/postValidation.js";
import express from "express";
const postRoutes = express.Router();
postRoutes.get("/posts", readPosts);
postRoutes.get("/readmyposts", verifyToken, getMyPosts);
postRoutes.post("/posts", verifyToken, validation(createPostSchema), addPost);
postRoutes.put(
  "/posts/:id",
  verifyToken,
  validation(updatePostSchema),
  editPost,
);
postRoutes.delete("/posts/:id", verifyToken, removePost);
export default postRoutes;
