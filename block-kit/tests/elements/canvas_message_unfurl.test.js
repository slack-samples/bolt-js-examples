import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/elements/canvas_message_unfurl.js";

describe("canvas_message_unfurl", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "canvas_message_unfurl",
              root_message_ts: "1783613573",
              root_message_channel: "CABCDEFGHI",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
