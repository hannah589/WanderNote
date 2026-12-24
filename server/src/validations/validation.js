const Joi = require('joi');

// Define the validation rules
const registerSchema = Joi.object({
  firstName: Joi.string().trim().min(1).max(30).required().messages({
      'string.empty': 'This field is required.',
      'string.pattern.base': 'This field cannot contain special characters.'
    }),

  lastName: Joi.string().trim().min(1).max(30).required(),
  email: Joi.string().trim().email({ minDomainSegments: 2}).required(),
  image: Joi.string().allow('', null), // Optional field
  password: Joi.string().min(8).max(60).pattern(/^[a-zA-Z0-9!@#$%^&*]+$/).required()
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email({ minDomainSegments: 2 }).required(),
  password: Joi.string().required()
});

const destinationsSchema = Joi.object({
  city: Joi.string().trim().required(),
  country: Joi.string().trim().required(),
  continent: Joi.string().trim().required().messages({
      'string.empty': 'Please select a continent.'
    }),
  category: Joi.string().trim().messages({
      'string.empty': 'Please select a category.'
    }),
  description: Joi.string().trim(),
  image: Joi.string().trim(),
  tourismUrls: Joi.array().items(Joi.string().uri()),
})

// .trim only on string

module.exports = { registerSchema, loginSchema, destinationsSchema };
