/**
 * Renders as a link to a workflow.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/workflow-mention-element/}
 */

/**
 * A rich text block with a workflow mention in a section.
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
            type: "workflow_mention",
            workflow_id: "Wf123ABC456",
            function_trigger_id: "Ft123ABC456",
            text: "Run workflow",
          },
        ],
      },
    ],
  };
  return block;
}
