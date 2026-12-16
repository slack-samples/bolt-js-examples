/**
 * Renders as a Salesforce data field reference.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/salesforce-data-field-element/}
 */

/**
 * A rich text block with a Salesforce data field in a section.
 *
 * @returns {import('@slack/types').RichTextBlock}
 */
export function example01() {
  /**
   * @type {import('@slack/types').RichTextBlock}
   */
  const block = {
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
  return block;
}

/**
 * A rich text block with a Salesforce data field that shows its field label.
 *
 * @returns {import('@slack/types').RichTextBlock}
 */
export function example02() {
  /**
   * @type {import('@slack/types').RichTextBlock}
   */
  const block = {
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
  return block;
}
