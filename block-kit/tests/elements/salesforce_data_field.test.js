import * as assert from "node:assert";
import { describe, it } from "node:test";
import {
  example01,
  example02,
} from "../../src/elements/salesforce_data_field.js";

describe("salesforce_data_field", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "salesforce_data_field",
              salesforce_record_id: "001ABC456DEF789",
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
              text: "Borant renewal ",
            },
            {
              type: "salesforce_data_field",
              salesforce_record_id: "006ABC456DEF789",
              salesforce_field_label: "Close Date",
              salesforce_field_api_name: "CloseDate",
              salesforce_include_field_label: true,
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
