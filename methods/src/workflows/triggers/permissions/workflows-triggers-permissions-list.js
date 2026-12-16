import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the workflows.triggers.permissions.list method
const response = await client.workflows.triggers.permissions.list({
  trigger_id: "Ft0000000001",
});

// Inspect the response
console.log(response);
