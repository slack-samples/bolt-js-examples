/**
 * Renders as an inline preview of a message inside a canvas message.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/canvas-message-unfurl-element/}
 */

/**
 * A rich text block with a canvas message unfurl in a section.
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
            type: "canvas_message_unfurl",
            root_message_ts: "1783613573",
            root_message_channel: "CABCDEFGHI",
          },
        ],
      },
    ],
  };
  return block;
}
