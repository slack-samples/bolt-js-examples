import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the assistant.threads.setStatus method
const response = await client.assistant.threads.setStatus({
  status: "is working on your request...",
  channel_id: "D324567865",
  thread_ts: "1724264405.531769",
});

// Inspect the response
console.log(response);
