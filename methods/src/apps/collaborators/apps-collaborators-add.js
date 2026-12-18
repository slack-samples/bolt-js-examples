import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the apps.collaborators.add method
const response = await client.apps.collaborators.add({
  app_id: "A0123456789",
  user_id: "U0123456789",
});

// Inspect the response
console.log(response);
