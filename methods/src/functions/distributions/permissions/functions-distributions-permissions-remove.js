import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the functions.distributions.permissions.remove method
const response = await client.functions.distributions.permissions.remove({
  function_id: "Fn12345",
  user_ids: ["U1234", "U2345", "U3456"],
});

// Inspect the response
console.log(response);
