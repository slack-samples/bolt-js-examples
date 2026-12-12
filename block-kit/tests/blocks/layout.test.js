import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01, example02 } from "../../src/blocks/layout.js";

describe("layout", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "layout",
      label: "Deal summary for Borant Corp",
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
      fallback: [
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: "*Deal summary for Borant Corp*\nStage: Negotiation · Amount: $125,000 · Close: 2026-10-15",
          },
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });

  it("example02", () => {
    const block = example02();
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
