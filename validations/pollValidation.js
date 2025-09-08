const Joi = require("joi");

const createPollValidation = Joi.object({
  question: Joi.string().min(5).required().messages({
    "string.empty": "Question is required",
    "string.min": "Question must be at least 5 characters long"
  }),
  options: Joi.array().items(Joi.string().required()).min(2).required().messages({
    "array.min": "At least 2 options are required",
  }),
});

const voteValidation = Joi.object({
  optionId: Joi.string().required().messages({
    "string.empty": "Option ID is required"
  }),
});

module.exports = { createPollValidation, voteValidation };