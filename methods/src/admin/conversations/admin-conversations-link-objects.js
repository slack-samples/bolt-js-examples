import { WebClient } from "@slack/web-api";

// Read a token from an environment variable
const token = process.env.SLACK_TOKEN;

// Initialize
const client = new WebClient(token);

// Call the admin.conversations.linkObjects method
const response = await client.admin.conversations.linkObjects({
  channel: "C0123456789",
  record_id: "0019000000DmehKAAR",
  salesforce_org_id: "00DGC00000024hsuWY",
});

// Inspect the response
console.log(response);
