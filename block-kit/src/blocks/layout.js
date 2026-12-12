/**
 * Arranges other blocks into a grid of rows and side-by-side items.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/blocks/layout-block/}
 */

/**
 * An omitted fallback means clients that don't support layout blocks see none of the content, so supply fallback whenever the layout carries information the message can't do without.
 *
 * @returns {import('@slack/types').LayoutBlock}
 */
export function example01() {
  /**
   * @type {import('@slack/types').LayoutBlock}
   */
  const block = {
    type: "layout",
    label: "Deal summary for Borant Corp",
    rows: [
      {
        items: [
          {
            block: {
              type: "section",
              text: {
                type: "mrkdwn",
                text: "*Stage*\nNegotiation",
              },
            },
          },
          {
            block: {
              type: "section",
              text: {
                type: "mrkdwn",
                text: "*Amount*\n$125,000",
              },
            },
          },
          {
            block: {
              type: "section",
              text: {
                type: "mrkdwn",
                text: "*Close*\n2026-08-15",
              },
            },
          },
        ],
      },
      {
        items: [
          {
            block: {
              type: "section",
              text: {
                type: "mrkdwn",
                text: "*Next Steps*\nSchedule sponsor meeting and finalize agreement",
              },
            },
          },
        ],
      },
      {
        items: [
          {
            width: "narrow",
            horizontal_alignment: "end",
            block: {
              type: "actions",
              elements: [
                {
                  type: "button",
                  text: {
                    type: "plain_text",
                    text: "View in Salesforce",
                  },
                  style: "primary",
                },
                {
                  type: "button",
                  text: {
                    type: "plain_text",
                    text: "Update Stage",
                  },
                  style: "danger",
                },
              ],
            },
          },
        ],
      },
    ],
    fallback: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: "*Deal summary for Borant Corp*\nStage: Negotiation · Amount: $125,000 · Close: 2026-10-15",
        },
      },
    ],
  };
  return block;
}

/**
 * A sales agent summarizes a deal with structured side-by-side layout.
 *
 * @returns {import('@slack/types').LayoutBlock}
 */
export function example02() {
  /**
   * @type {import('@slack/types').LayoutBlock}
   */
  const block = {
    type: "layout",
    block_id: "deal_summary_layout",
    label: "Deal summary for Borant Corp",
    is_label_visible: true,
    rows: [
      {
        items: [
          {
            block: {
              type: "section",
              text: {
                type: "mrkdwn",
                text: "*Stage*\nNegotiation",
              },
            },
          },
          {
            block: {
              type: "section",
              text: {
                type: "mrkdwn",
                text: "*Amount*\n$125,000",
              },
            },
          },
          {
            block: {
              type: "section",
              text: {
                type: "mrkdwn",
                text: "*Close*\n2026-08-15",
              },
            },
          },
        ],
      },
      {
        items: [
          {
            block: {
              type: "section",
              text: {
                type: "mrkdwn",
                text: "*Next Steps*\nSchedule sponsor meeting and finalize agreement",
              },
            },
          },
        ],
      },
      {
        items: [
          {
            width: "narrow",
            horizontal_alignment: "end",
            block: {
              type: "actions",
              elements: [
                {
                  type: "button",
                  text: {
                    type: "plain_text",
                    text: "View in Salesforce",
                  },
                  style: "primary",
                },
                {
                  type: "button",
                  text: {
                    type: "plain_text",
                    text: "Update Stage",
                  },
                  style: "danger",
                },
              ],
            },
          },
        ],
      },
    ],
  };
  return block;
}
