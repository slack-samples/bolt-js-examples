import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the apps.managedInstall method
const response = await client.apps.managedInstall({
  app_id: "A0123456789",
  team_ids: ["T00000001", "T00000002"],
});

// Inspect the response
console.log(response);
