import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the functions.workflows.steps.responses.export method
const response = await client.functions.workflows.steps.responses.export({
  step_id: "0",
  workflow_id: "WfABC123",
});

// Inspect the response
console.log(response);
