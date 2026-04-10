import {
  readUsers,
  addUser,
  editUser,
  removeUser,
  register,
  login,
} from "../controller/userController.js";
import { checkEmail } from "../middleware/checkEmail.js";
import { hashPassword } from "../middleware/hashPassword.js";
import { comparePassword } from "../middleware/comparePassword.js";
import { validation } from "../middleware/validation.js";
import {
  createUserSchema,
  updateUserSchema,
  loginSchema,
} from "../validation/userValidation.js";
import express from "express";
const userRoutes = express.Router();
userRoutes.get("/users", readUsers);
userRoutes.post("/users", validation(createUserSchema), addUser);
userRoutes.put("/users/:id", validation(updateUserSchema), editUser);
userRoutes.delete("/users/:id", removeUser);
userRoutes.post(
  "/register",
  validation(createUserSchema),
  checkEmail,
  hashPassword,
  register,
);
userRoutes.post(
  "/login",
  validation(loginSchema),
  checkEmail,
  comparePassword,
  login,
);
export default userRoutes;
