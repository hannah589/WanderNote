import Joi from 'joi';

export const addUserSchema = Joi.object({
  username: Joi.string().required().messages({
    'string.empty': 'Username is required'
  }),

  email: Joi.string().email({ tlds: { allow: false } }).required().messages({
    'string.empty': 'Email is required',
    'string.email': 'Please enter a valid email'
  }),

  password: Joi.string().min(6).required().messages({
    'string.empty': 'Password is required',
    'string.min': 'Password must be at least 6 characters'
  })
});

export const editUserSchema = Joi.object({
  username: Joi.string().required(),

  email: Joi.string().email({ tlds: { allow: false } }).required(),

  password: Joi.string().allow('').optional()
});