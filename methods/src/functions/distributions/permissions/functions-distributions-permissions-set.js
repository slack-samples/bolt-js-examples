import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the functions.distributions.permissions.set method
const response = await client.functions.distributions.permissions.set({
  function_id: "Fn12345",
  permission_type: "named_entities",
  user_ids: ["U1234", "U2345", "U3456"],
});

// Inspect the response
console.log(response);
