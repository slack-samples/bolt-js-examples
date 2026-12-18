/**
 * Defines an object containing Slack icon information to be used in a card block.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/composition-objects/slack-icon-object/}
 */

/**
 * A card block using slack_icon.
 *
 * @returns {import('@slack/types').CardBlock}
 */
export function example01() {
  /**
   * @type {import('@slack/types').CardBlock}
   */
  const block = {
    type: "card",
    slack_icon: {
      type: "icon",
      name: "rocket",
    },
    title: {
      type: "mrkdwn",
      text: "Lumon Industries",
    },
    subtitle: {
      type: "mrkdwn",
      text: "Committed to work-life balance",
    },
    body: {
      type: "mrkdwn",
      text: "Please enjoy each card equally.",
    },
  };
  return block;
}
