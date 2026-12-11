import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the slackbot.feedback.list method
const response = await client.slackbot.feedback.list({
  since: Math.floor(Date.now() / 1000) - 7 * 24 * 60 * 60,
  until: Math.floor(Date.now() / 1000),
});

// Inspect the response
console.log(response);
