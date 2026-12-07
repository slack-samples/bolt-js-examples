import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the bookmarks.list method
const response = await client.bookmarks.list({
  channel_id: "C123TGZ4XYX",
});

// Inspect the response
console.log(response);
