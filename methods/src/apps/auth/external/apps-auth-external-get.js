import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the apps.auth.external.get method
const response = await client.apps.auth.external.get({
  external_token_id: "Et12345ABCDE",
  force_refresh: true,
});

// Inspect the response
console.log(response);
