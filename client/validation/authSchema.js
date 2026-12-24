//regular expressions: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
import Joi from 'joi';

export const loginSchema = Joi.object({
  email: Joi.string()
    .trim()
    .email({ minDomainSegments: 2 }).required()
    .messages({
      'string.empty': 'Email is required',
      'any.required': 'Email is required',
    }),

  password: Joi.string()
    .required()
    .messages({
      'string.empty': 'Password is required',
      'any.required': 'Password is required',
    })
});


export const registerSchema = Joi.object({
    firstName: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.empty': 'First name is required',
      'string.min': 'First name must be at least 2 characters',
      'string.max': 'First name cannot exceed 50 characters',
      'any.required': 'Required field',
    }),

  lastName: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.empty': 'Last name is required',
      'string.min': 'Last name must be at least 2 characters',
      'string.max': 'Last name cannot exceed 50 characters',
      'any.required': 'Last name is required',
    }),

  email: Joi.string()
    .trim()
    .email({ minDomainSegments: 2 }) 
    .required()
    .messages({
      'string.empty': 'Email is required.',
      'string.email': 'Please enter a valid email address.',
      'any.required': 'Email is required.'
    }),
  
  image: Joi.string()
    .trim()
    .allow('')
    .uri({ scheme: ['http', 'https'] })
    .messages({
      'string.uri': 'Please enter a valid image URL',
    }),

  password: Joi.string()
    .pattern(/^[a-zA-Z0-9!@#$%^&*]+$/)
    .required()
    .messages({
      'string.empty': 'Password is required.',
      'string.pattern.base': 'Password must be at least 8 characters and contain at least one letter and one number.',
      'any.required': 'Password is required.',
    }),

    passwordCompare: Joi.string()
    .valid(Joi.ref('password'))
    .required()
    .messages({
      'string.empty': 'Please re-enter your password',
      'any.only': 'Passwords do not match',
      'any.required': 'Please re-enter your password',
    }),
});