import Joi from "joi";

export const createUserSchema = Joi.object({
  name: Joi.string().required().min(3).max(20),
  email: Joi.string().required().email(),
  age: Joi.number().required().min(18).max(100),
  password: Joi.string()
    .required()
    .min(6)
    .max(20)
    .pattern(new RegExp("^(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{6,}$")),
});

export const updateUserSchema = Joi.object({
  name: Joi.string().min(3).max(20),
  email: Joi.string().email(),
  age: Joi.number().min(18).max(100),
  password: Joi.string().min(6).max(20),
}).min(1);

export const loginSchema = Joi.object({
  email: Joi.string().required().email(),
  password: Joi.string().required(),
});
