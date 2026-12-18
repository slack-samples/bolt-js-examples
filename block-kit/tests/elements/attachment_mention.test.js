import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/elements/attachment_mention.js";

describe("attachment_mention", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "attachment_mention",
              url: "https://example.com/attachment",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
