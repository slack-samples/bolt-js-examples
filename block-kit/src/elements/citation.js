/**
 * Renders as an AI citation (file, external, web, message, or memory).
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/citation-element/}
 */

/**
 * A rich text block with a citation of a canvas, using a file details object.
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
            type: "text",
            text: "The launch moved to March 4.",
          },
          {
            type: "citation",
            url: "https://example.slack.com/docs/T0123456789/F0123456789",
            text: "Borant launch plan",
            index: 1,
            is_slack_url: true,
            details: {
              citation_type: "file",
              descriptor: "Canvas",
              file_id: "F0123456789",
            },
          },
        ],
      },
    ],
  };
  return block;
}

/**
 * A rich text block with two citations in one answer, using web and message details objects.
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
            text: "Borant's support hours are 8 AM to 6 PM Central",
          },
          {
            type: "citation",
            url: "https://example.com/support",
            text: "Borant support",
            index: 1,
            details: {
              citation_type: "web",
              display_name: "example.com",
              title: "Borant support",
              snippet:
                "Our support team is available weekdays from 8 AM to 6 PM Central.",
            },
          },
          {
            type: "text",
            text: ", and weekend coverage starts next month",
          },
          {
            type: "citation",
            url: "https://example.slack.com/archives/C0123456789/p1720710212123456",
            text: "Message in #help-desk",
            index: 2,
            is_slack_url: true,
            details: {
              citation_type: "message",
              channel: "C0123456789",
              message_ts: "1720710212.123456",
            },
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
