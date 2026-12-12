/**
 * Renders as a user mention in canvas content.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/canvas-user-mention-element/}
 */

/**
 * A rich text block with a canvas user mention in a section.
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
            type: "canvas_user_mention",
            user_id: "U123ABC456",
          },
        ],
      },
    ],
  };
  return block;
}
