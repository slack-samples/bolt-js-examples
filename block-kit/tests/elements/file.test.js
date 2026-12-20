import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01, example02 } from "../../src/elements/file.js";

describe("file", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "file",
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
              text: "The signed contract is ",
            },
            {
              type: "file",
              file_id: "F0123456789",
              text: "borant-contract.pdf",
              url: "https://example.slack.com/files/U0123456789/F0123456789/borant-contract.pdf",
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
