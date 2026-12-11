import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the slackbot.traces.list method
const day = 24 * 60 * 60;
const until = Math.floor(Date.now() / 1000) - day;
const response = await client.slackbot.traces.list({
  since: until - 7 * day,
  until,
});

// Inspect the response
console.log(response);
