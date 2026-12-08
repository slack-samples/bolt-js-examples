import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the bookmarks.add method
const response = await client.bookmarks.add({
  channel_id: "C123TGZ4XYX",
  title: "bookmark-example",
  type: "link",
  link: "http://slack.com",
});

// Inspect the response
console.log(response);
