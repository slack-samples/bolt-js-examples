import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/elements/message_mention.js";

describe("message_mention", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "message_mention",
              channel_id: "C123ABC456",
              message_ts: "1720710212.123456",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
