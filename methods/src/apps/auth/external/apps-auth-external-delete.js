import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the apps.auth.external.delete method
const response = await client.apps.auth.external.delete({
  app_id: "A12345",
});

// Inspect the response
console.log(response);
