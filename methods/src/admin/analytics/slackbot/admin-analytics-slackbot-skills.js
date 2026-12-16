import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the admin.analytics.slackbot.skills method
const response = await client.admin.analytics.slackbot.skills({
  date: "2026-09-13",
});

// Inspect the response
console.log(response);
