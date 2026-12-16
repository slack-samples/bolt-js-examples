import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01, example02, example03 } from "../../src/elements/tag.js";

describe("tag", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "tag",
              text: "In progress",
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
              text: "Login times out on mobile ",
            },
            {
              type: "tag",
              text: "Bug",
              color: "red",
            },
            {
              type: "text",
              text: " ",
            },
            {
              type: "tag",
              text: "In review",
              color: "yellow",
            },
            {
              type: "text",
              text: " ",
            },
            {
              type: "tag",
              text: "Mobile",
              color: "blue",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });

  it("example03", () => {
    const block = example03();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_list",
          style: "bullet",
          elements: [
            {
              type: "rich_text_section",
              elements: [
                {
                  type: "text",
                  text: "Billing page redesign ",
                },
                {
                  type: "tag",
                  text: "Shipped",
                  color: "green",
                },
              ],
            },
            {
              type: "rich_text_section",
              elements: [
                {
                  type: "text",
                  text: "Search filters ",
                },
                {
                  type: "tag",
                  text: "In progress",
                  color: "indigo",
                },
              ],
            },
            {
              type: "rich_text_section",
              elements: [
                {
                  type: "text",
                  text: "Dark mode for reports ",
                },
                {
                  type: "tag",
                  text: "Not started",
                  color: "gray",
                },
              ],
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
