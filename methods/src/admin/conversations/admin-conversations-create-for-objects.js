import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the admin.conversations.createForObjects method
const response = await client.admin.conversations.createForObjects({
  object_id: "0019000000DmehKAAR",
  salesforce_org_id: "00DGC00000024hsuWY",
  invite_object_team: true,
});

// Inspect the response
console.log(response);
