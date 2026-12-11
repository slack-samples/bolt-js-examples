import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/elements/canvas_user_mention.js";

describe("canvas_user_mention", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "canvas_user_mention",
              user_id: "U123ABC456",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
