import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the admin.conversations.unlinkObjects method
const response = await client.admin.conversations.unlinkObjects({
  channel: "C0123456789",
  new_name: "unlinked-channel",
});

// Inspect the response
console.log(response);
