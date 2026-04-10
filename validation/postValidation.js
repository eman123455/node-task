import Joi from "joi";

export const createPostSchema = Joi.object({
  title: Joi.string().required().min(3).max(100),
  content: Joi.string().required().min(3),
});

export const updatePostSchema = Joi.object({
  title: Joi.string().min(3).max(100),
  content: Joi.string().min(3),
}).min(1);
