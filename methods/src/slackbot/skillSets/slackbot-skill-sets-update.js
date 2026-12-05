import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the slackbot.skillSets.update method
const response = await client.slackbot.skillSets.update({
  skill_set_id: "F0789IJKL",
  display_name: "Sales toolkit",
  description:
    "Skills for preparing customer calls, writing proposals, and following up on deals.",
});

// Inspect the response
console.log(response);
