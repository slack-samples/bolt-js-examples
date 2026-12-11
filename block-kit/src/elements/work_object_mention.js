/**
 * Renders as a Work Object reference.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/work-object-mention-element/}
 */

/**
 * A rich text block with a Work Object mention in a section.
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
            type: "work_object_mention",
            entity_id: "E123ABC456",
            app_id: "A123ABC456",
            text: "Work object",
            url: "https://example.com/work-object",
          },
        ],
      },
    ],
  };
  return block;
}
