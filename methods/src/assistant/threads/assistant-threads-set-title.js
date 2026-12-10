import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the assistant.threads.setTitle method
const response = await client.assistant.threads.setTitle({
  title: "Holidays this year",
  channel_id: "D324567865",
  thread_ts: "1786543.345678",
});

// Inspect the response
console.log(response);
