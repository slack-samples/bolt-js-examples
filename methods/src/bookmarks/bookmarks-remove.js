import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the bookmarks.remove method
const response = await client.bookmarks.remove({
  channel_id: "C123TGZ4XYX",
  bookmark_id: "Bk033XFJ9BTJ",
});

// Inspect the response
console.log(response);
