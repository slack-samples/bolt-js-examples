import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the slackbot.feedback.list method
const response = await client.slackbot.feedback.list({
  since: 1790985600,
  until: 1791244800,
});

// Inspect the response
console.log(response);
