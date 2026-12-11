import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the bookmarks.edit method
const response = await client.bookmarks.edit({
  channel_id: "C1RQ000",
  bookmark_id: "Bk033XFJ9BTJ",
  title: "bookmark-1",
  link: "https://google.com",
  emoji: ":clap:",
});

// Inspect the response
console.log(response);
