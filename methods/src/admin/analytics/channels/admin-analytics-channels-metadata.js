import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the admin.analytics.channels.metadata method
const response = await client.admin.analytics.channels.metadata({
  team_id: "T1234567890",
  privacy: "all",
  query: "launch",
  cursor: "Y2hhbm5lbHNfbWV0YWRhdGE6QW9JSUtqWTA=",
});

// Inspect the response
console.log(response);
