import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the admin.analytics.channels.activity method
const response = await client.admin.analytics.channels.activity({
  date: "2026-09-30",
  team_id: "T1234567890",
  privacy: "all",
  channel_ids: "C0123ABCD,C0456EFGH",
  cursor: "Y2hhbm5lbHNfYWN0aXZpdHk6QW9JSUtqWTA=",
});

// Inspect the response
console.log(response);
