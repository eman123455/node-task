import {
  readComments,
  addComment,
  editComment,
  removeComment,
  readMyComments,
} from "../controller/commentController.js";
import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { validation } from "../middleware/validation.js";
import {
  createCommentSchema,
  updateCommentSchema,
} from "../validation/commentValidation.js";
const commentRoutes = express.Router();
commentRoutes.get("/comments", readComments);
commentRoutes.get("/readmycomments", verifyToken, readMyComments);
commentRoutes.post(
  "/comments",
  verifyToken,
  validation(createCommentSchema),
  addComment,
);
commentRoutes.put(
  "/comments/:id",
  verifyToken,
  validation(updateCommentSchema),
  editComment,
);
commentRoutes.delete("/comments/:id", verifyToken, removeComment);

export default commentRoutes;
