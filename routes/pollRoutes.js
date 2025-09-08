const express = require("express");
const router = express.Router();
const pollController = require("../controllers/pollController");
const validate = require("../middleware/validate");
const { createPollValidation, voteValidation } = require("../validations/pollValidation");

/**
 * @swagger
 * tags:
 *   name: Polls
 *   description: Poll management API
 */

/**
 * @swagger
 * /polls:
 *   post:
 *     summary: Create a new poll
 *     tags: [Polls]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               question:
 *                 type: string
 *                 example: "What is your favorite color?"
 *               options:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["Red", "Blue", "Green"]
 *     responses:
 *       201:
 *         description: Poll created successfully
 *       400:
 *         description: Validation error
 */
router.post("/polls", validate(createPollValidation), pollController.createPoll);

/**
 * @swagger
 * /polls:
 *   get:
 *     summary: Get all polls
 *     tags: [Polls]
 *     responses:
 *       200:
 *         description: List of all polls
 */
router.get("/polls", pollController.getAllPolls);

/**
 * @swagger
 * /polls/{id}:
 *   get:
 *     summary: Get details of a single poll
 *     tags: [Polls]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Poll ID
 *     responses:
 *       200:
 *         description: Poll details retrieved successfully
 *       400:
 *         description: Invalid poll ID
 *       404:
 *         description: Poll not found
 */
router.get("/polls/:id", pollController.getPollDetails);

/**
 * @swagger
 * /polls/{id}/vote:
 *   post:
 *     summary: Vote for a poll
 *     tags: [Polls]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Poll ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               option:
 *                 type: string
 *                 example: "Red"
 *     responses:
 *       200:
 *         description: Vote counted successfully
 *       400:
 *         description: Invalid poll ID or option
 *       404:
 *         description: Poll not found
 */
router.post("/polls/:id/vote", validate(voteValidation), pollController.votePoll);

module.exports = router;
