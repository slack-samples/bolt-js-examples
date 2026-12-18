import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/blocks/auth_provider.js";

describe("auth_provider", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "auth_provider",
      value: "borant",
      name: {
        type: "plain_text",
        text: "Borant",
      },
      description: {
        type: "plain_text",
        text: "Get updates from Borant in Slack.",
      },
      is_connected: true,
      icon_url: "https://docs.slack.dev/img/logos/parrot.png",
      disconnect_url: "https://accounts.example.com/disconnect",
      connected_identity: {
        type: "plain_text",
        text: "zev@example.com",
      },
      connected_context: {
        type: "plain_text",
        text: "Borant Corp workspace",
      },
      accessory: {
        type: "overflow",
        action_id: "borant_manage",
        options: [
          {
            text: {
              type: "plain_text",
              text: "Switch accounts",
            },
            value: "switch_accounts",
          },
        ],
      },
    };
    assert.deepStrictEqual(block, expected);
  });
});
