import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the todos.create method
const response = await client.todos.create({
  date_due: 1753142400,
  channel_id: "C0123456789",
  message_ts: "1752969600.000200",
});

// Inspect the response
console.log(response);
