import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01, example02 } from "../../src/elements/list_record.js";

describe("list_record", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "list_record",
              file_id: "F0123456789",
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
              text: "Ron is fixing ",
            },
            {
              type: "list_record",
              file_id: "F0123456789",
              record_id: "Rec0123456789",
              text: "Login times out on mobile",
              url: "https://example.slack.com/lists/T0123456789/F0123456789?record_id=Rec0123456789",
            },
            {
              type: "text",
              text: " this sprint.",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
