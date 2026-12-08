import Joi from 'joi';

const destinationSchema = Joi.object({
  city: Joi.string()
    .trim()
    .pattern(/^[a-zA-Z\s'-]+$/)
    .required()
    .messages({
      'string.empty': 'The city field is required.',
      'string.pattern.base': 'City cannot contain special characters.',
      'any.required': 'This field is required.'
    }),

  country: Joi.string()
    .trim()
    .required()
    .messages({
      'string.empty': 'The country field is required.',
      'any.required': 'This field is required.'
    }),

  continent: Joi.string()
    .required()
    .messages({
      'string.empty': 'Please select a continent.',
      'any.required': 'This field is required.'
    }),

  category: Joi.string()
    .required()
    .messages({
      'string.empty': 'Please select a category.',
      'any.required': 'This field is required.'
    }),

  description: Joi.string()
    .trim()
    .required()
    .messages({
      'string.empty': 'The description field is required.',
      'any.required': 'This field is required.'
    }),

  image: Joi.string().allow(''),

  tourismUrls: Joi.string().allow('')
});

export default destinationSchema;
