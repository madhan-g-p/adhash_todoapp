const Joi = require('joi');

exports.registerSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  mobile: Joi.string().min(10).required(),
  password: Joi.string().min(6).required(),
  county: Joi.string().allow(''),
  city: Joi.string().allow(''),
  state: Joi.string().allow(''),
  gender: Joi.string().valid('Male', 'Female', 'Other')
});

exports.taskSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(''),
  startDate: Joi.date().iso(),
  endDate: Joi.date().iso(),
  totalTask: Joi.number().integer().min(1).default(1),
  status: Joi.string().valid('Pending', 'In Progress', 'Completed')
});