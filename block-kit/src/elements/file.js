/**
 * Renders as a link to a Slack file.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/file-element/}
 */

/**
 * A rich text block with a file element in a section.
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
            type: "file",
            file_id: "F0123456789",
          },
        ],
      },
    ],
  };
  return block;
}

/**
 * A rich text block with a file element that has a title and URL, inside a sentence.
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
  return block;
}
