const Joi = require('joi');

// Validator for creating a new Todo
const createTodo = Joi.object({
  title: Joi.string()
    .min(1)
    .max(100)
    .required()
    .messages({
      'string.empty': 'Title is required',
      'any.required': 'Title is required',
      'string.max': 'Title cannot be longer than 200 characters'
    }),
  description: Joi.string()
    .allow('', null)
    .max(500)
    .messages({
      'string.max': 'Description cannot be longer than 500 characters'
    }),
  done: Joi.boolean()
    .default(false)
});

// Validator for updating an existing Todo
const updateTodo = Joi.object({
  title: Joi.string()
    .min(1)
    .max(200)
    .messages({
      'string.empty': 'Title cannot be empty',
      'string.max': 'Title cannot be longer than 200 characters'
    }),
  description: Joi.string()
    .allow('', null)
    .max(500)
    .messages({
      'string.max': 'Description cannot be longer than 500 characters'
    }),
  done: Joi.boolean()
}).min(1); // Require at least one field to update

module.exports = { createTodo, updateTodo };
