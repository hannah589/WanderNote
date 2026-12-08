//regular expressions: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
import Joi from 'joi';

export const userSchema = Joi.object({
  email: Joi.string()
    .trim()
    .email({ minDomainSegments: 2 }).required()
    .messages({
      'string.empty': 'Email is required.'
      
    }),

  password: Joi.string()
    .pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/)
    .required()
    .messages({
      'string.pattern.base': 'Password must be at least 8 characters and contain a letter and number.'
    })
});