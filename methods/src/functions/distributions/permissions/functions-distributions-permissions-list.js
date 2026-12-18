import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the functions.distributions.permissions.list method
const response = await client.functions.distributions.permissions.list({
  function_id: "Fn12345",
});

// Inspect the response
console.log(response);
