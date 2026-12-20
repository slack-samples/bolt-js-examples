import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/elements/work_object_mention.js";

describe("work_object_mention", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "work_object_mention",
              entity_id: "E123ABC456",
              app_id: "A123ABC456",
              text: "Work object",
              url: "https://example.com/work-object",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
