import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the slackbot.skillSets.list method
const response = await client.slackbot.skillSets.list({
  filter: "owned",
});

// Inspect the response
console.log(response);
