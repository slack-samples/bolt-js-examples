import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01, example02 } from "../../src/elements/citation.js";

describe("citation", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "text",
              text: "The launch moved to March 4.",
            },
            {
              type: "citation",
              url: "https://example.slack.com/docs/T0123456789/F0123456789",
              text: "Borant launch plan",
              index: 1,
              is_slack_url: true,
              details: {
                citation_type: "file",
                descriptor: "Canvas",
                file_id: "F0123456789",
              },
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });

  it("example02", () => {
    const block = example02();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "text",
              text: "Borant's support hours are 8 AM to 6 PM Central",
            },
            {
              type: "citation",
              url: "https://example.com/support",
              text: "Borant support",
              index: 1,
              details: {
                citation_type: "web",
                display_name: "example.com",
                title: "Borant support",
                snippet:
                  "Our support team is available weekdays from 8 AM to 6 PM Central.",
              },
            },
            {
              type: "text",
              text: ", and weekend coverage starts next month",
            },
            {
              type: "citation",
              url: "https://example.slack.com/archives/C0123456789/p1720710212123456",
              text: "Message in #help-desk",
              index: 2,
              is_slack_url: true,
              details: {
                citation_type: "message",
                channel: "C0123456789",
                message_ts: "1720710212.123456",
              },
            },
            {
              type: "text",
              text: ".",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
