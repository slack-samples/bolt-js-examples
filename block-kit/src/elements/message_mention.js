/**
 * Renders as a link to a Slack message.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/message-mention-element/}
 */

/**
 * A rich text block with a message mention in a section.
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
            type: "message_mention",
            channel_id: "C123ABC456",
            message_ts: "1720710212.123456",
          },
        ],
      },
    ],
  };
  return block;
}
