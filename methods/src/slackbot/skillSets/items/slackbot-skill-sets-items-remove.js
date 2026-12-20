import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the slackbot.skillSets.items.remove method
const response = await client.slackbot.skillSets.items.remove({
  skill_set_id: "F0789IJKL",
  skill_ids: ["F0123ABCD", "F0456EFGH"],
});

// Inspect the response
console.log(response);
