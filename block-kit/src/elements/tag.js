/**
 * Renders as a colored tag or pill.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/block-elements/tag-element/}
 */

/**
 * A rich text block with a tag without a color.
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
            type: "tag",
            text: "In progress",
          },
        ],
      },
    ],
  };
  return block;
}

/**
 * A rich text block with tags in different colors after a line of text.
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
            text: "Login times out on mobile ",
          },
          {
            type: "tag",
            text: "Bug",
            color: "red",
          },
          {
            type: "text",
            text: " ",
          },
          {
            type: "tag",
            text: "In review",
            color: "yellow",
          },
          {
            type: "text",
            text: " ",
          },
          {
            type: "tag",
            text: "Mobile",
            color: "blue",
          },
        ],
      },
    ],
  };
  return block;
}

/**
 * A rich text block with a bulleted list that has a status tag on each item.
 *
 * @returns {import('@slack/types').RichTextBlock}
 */
export function example03() {
  /**
   * @type {import('@slack/types').RichTextBlock}
   */
  const block = {
    type: "rich_text",
    elements: [
      {
        type: "rich_text_list",
        style: "bullet",
        elements: [
          {
            type: "rich_text_section",
            elements: [
              {
                type: "text",
                text: "Billing page redesign ",
              },
              {
                type: "tag",
                text: "Shipped",
                color: "green",
              },
            ],
          },
          {
            type: "rich_text_section",
            elements: [
              {
                type: "text",
                text: "Search filters ",
              },
              {
                type: "tag",
                text: "In progress",
                color: "indigo",
              },
            ],
          },
          {
            type: "rich_text_section",
            elements: [
              {
                type: "text",
                text: "Dark mode for reports ",
              },
              {
                type: "tag",
                text: "Not started",
                color: "gray",
              },
            ],
          },
        ],
      },
    ],
  };
  return block;
}
