import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/elements/workflow_mention.js";

describe("workflow_mention", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "workflow_mention",
              workflow_id: "Wf123ABC456",
              function_trigger_id: "Ft123ABC456",
              text: "Run workflow",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
