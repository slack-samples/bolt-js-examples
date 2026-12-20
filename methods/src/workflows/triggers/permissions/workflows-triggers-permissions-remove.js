import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the workflows.triggers.permissions.remove method
const response = await client.workflows.triggers.permissions.remove({
  trigger_id: "Ft0000000001",
  user_ids: ["U0000000001", "U0000000002"],
});

// Inspect the response
console.log(response);
