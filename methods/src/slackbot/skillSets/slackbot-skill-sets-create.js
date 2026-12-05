import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the slackbot.skillSets.create method
const response = await client.slackbot.skillSets.create({
  display_name: "Sales toolkit",
  description: "Skills for preparing customer calls and following up on deals.",
});

// Inspect the response
console.log(response);
