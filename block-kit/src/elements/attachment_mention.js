/**
 * Renders as a rich app attachment or entity reference.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/attachment-mention-element/}
 */

/**
 * A rich text block with an attachment mention in a section.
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
            type: "attachment_mention",
            url: "https://example.com/attachment",
          },
        ],
      },
    ],
  };
  return block;
}
