const Poll = require("../models/poll");
const { successResponse, errorResponse } = require("../utils/response");

// Create Poll
exports.createPoll = async (req, res, next) => {
  try {
    const { question, options } = req.body;

    const poll = new Poll({
      question,
      options: options.map((text) => ({ text })),
    });

    await poll.save();
    return successResponse(res, "Poll created successfully!", poll);
  } catch (error) {
    next(error);
  }
};

// Get All Polls
exports.getAllPolls = async (req, res, next) => {
  try {
    const polls = await Poll.find().select("question options");
    return successResponse(res, "Polls fetched successfully", polls);
  } catch (error) {
    next(error);
  }
};

// Get Poll Details by ID
exports.getPollDetails = async (req, res, next) => {
  try {
    const poll = await Poll.findById(req.params.id);
    if (!poll) return errorResponse(res, "Poll not found", 404);

    return successResponse(res, "Poll details fetched successfully", poll);
  } catch (error) {
    next(error);
  }
};

// Vote on a Poll
exports.votePoll = async (req, res, next) => {
  try {
    const { optionId } = req.body;
    const pollId = req.params.id;
    const userIp = req.ip;

    const poll = await Poll.findById(pollId);
    if (!poll) return errorResponse(res, "Poll not found", 404);

    // Check if user has already voted
    if (poll.voters.includes(userIp)) {
      return errorResponse(res, "You have already voted on this poll", 403);
    }

    const option = poll.options.id(optionId);
    if (!option) return errorResponse(res, "Option not found", 404);

    option.votes += 1;
    poll.voters.push(userIp);

    await poll.save();
    return successResponse(res, "Vote counted successfully!", poll);
  } catch (error) {
    next(error);
  }
};