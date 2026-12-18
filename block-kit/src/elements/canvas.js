/**
 * Renders as a link to a canvas.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/canvas-element/}
 */

/**
 * A rich text block with a canvas link in a section.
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
            type: "canvas",
            file_id: "F123ABC456",
          },
        ],
      },
    ],
  };
  return block;
}
