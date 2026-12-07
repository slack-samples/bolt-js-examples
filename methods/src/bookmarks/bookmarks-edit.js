import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the bookmarks.edit method
const response = await client.bookmarks.edit({
  channel_id: "C123TGZ4XYX",
  bookmark_id: "Bk033XFJ9BTJ",
  title: "bookmark-1",
});

// Inspect the response
console.log(response);
