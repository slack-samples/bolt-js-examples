import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the slackbot.skillSets.delete method
const response = await client.slackbot.skillSets.delete({
  skill_set_id: "F0789IJKL",
});

// Inspect the response
console.log(response);
