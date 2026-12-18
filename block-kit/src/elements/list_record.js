/**
 * Renders as a link to a Slack list record.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/list-record-element/}
 */

/**
 * A rich text block with a list record element in a section.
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
            type: "list_record",
            file_id: "F0123456789",
          },
        ],
      },
    ],
  };
  return block;
}

/**
 * A rich text block with a list record element that has a record_id, title, and URL, inside a sentence.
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
            text: "Ron is fixing ",
          },
          {
            type: "list_record",
            file_id: "F0123456789",
            record_id: "Rec0123456789",
            text: "Login times out on mobile",
            url: "https://example.slack.com/lists/T0123456789/F0123456789?record_id=Rec0123456789",
          },
          {
            type: "text",
            text: " this sprint.",
          },
        ],
      },
    ],
  };
  return block;
}
