import Joi from "joi";

export const createCommentSchema = Joi.object({
  content: Joi.string().required().min(1),
  post: Joi.string().required(),
});

export const updateCommentSchema = Joi.object({
  content: Joi.string().required().min(1),
});
