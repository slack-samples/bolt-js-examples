import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/blocks/layout.js";

describe("layout", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "layout",
      block_id: "deal_summary_layout",
      label: "Deal summary for Borant Corp",
      is_label_visible: true,
      rows: [
        {
          items: [
            {
              block: {
                type: "section",
                text: {
                  type: "mrkdwn",
                  text: "*Stage*\nNegotiation",
                },
              },
            },
            {
              block: {
                type: "section",
                text: {
                  type: "mrkdwn",
                  text: "*Amount*\n$125,000",
                },
              },
            },
            {
              block: {
                type: "section",
                text: {
                  type: "mrkdwn",
                  text: "*Close*\n2026-08-15",
                },
              },
            },
          ],
        },
        {
          items: [
            {
              block: {
                type: "section",
                text: {
                  type: "mrkdwn",
                  text: "*Next Steps*\nSchedule sponsor meeting and finalize agreement",
                },
              },
            },
          ],
        },
        {
          items: [
            {
              width: "narrow",
              horizontal_alignment: "end",
              block: {
                type: "actions",
                elements: [
                  {
                    type: "button",
                    text: {
                      type: "plain_text",
                      text: "View in Salesforce",
                    },
                    style: "primary",
                  },
                  {
                    type: "button",
                    text: {
                      type: "plain_text",
                      text: "Update Stage",
                    },
                    style: "danger",
                  },
                ],
              },
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
