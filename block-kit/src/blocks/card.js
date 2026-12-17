/**
 * Displays content in a card.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/blocks/card-block/}
 */

/**
 * A full card with an icon, title, subtitle, hero image, body, and an action button.
 *
 * @returns {import('@slack/types').CardBlock}
 */
export function example01() {
  /**
   * @type {import('@slack/types').CardBlock}
   */
  const block = {
    type: "card",
    icon: {
      type: "image",
      image_url: "https://docs.slack.dev/img/logos/slackbot.png",
      alt_text: "Icon",
    },
    title: {
      type: "mrkdwn",
      text: "Lumon Industries",
      verbatim: false,
    },
    subtitle: {
      type: "mrkdwn",
      text: "Committed to work-life balance",
      verbatim: false,
    },
    hero_image: {
      type: "image",
      image_url:
        "https://docs.slack.dev/img/guides/surfaces/app_home_abstract.png",
      alt_text: "Sample hero image",
    },
    body: {
      type: "mrkdwn",
      text: "Please enjoy each card equally.",
      verbatim: false,
    },
    actions: [
      {
        type: "button",
        text: {
          type: "plain_text",
          text: "Action Button",
          emoji: false,
        },
        action_id: "button_action",
      },
    ],
  };
  return block;
}
