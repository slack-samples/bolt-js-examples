import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/blocks/carousel.js";

describe("carousel", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "carousel",
      elements: [
        {
          type: "card",
          block_id: "carousel-card-1",
          icon: {
            type: "image",
            image_url: "https://docs.slack.dev/img/logos/slackbot.png",
            alt_text: "Icon",
          },
          title: {
            type: "mrkdwn",
            text: "MDR",
            verbatim: false,
          },
          subtitle: {
            type: "mrkdwn",
            text: "Refining data files",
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
            text: "Blue badge required to gain access.",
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
              action_id: "button_action_1",
            },
          ],
        },
        {
          type: "card",
          block_id: "carousel-card-2",
          icon: {
            type: "image",
            image_url: "https://docs.slack.dev/img/logos/slackbot.png",
            alt_text: "Icon",
          },
          title: {
            type: "mrkdwn",
            text: "O&D",
            verbatim: false,
          },
          subtitle: {
            type: "mrkdwn",
            text: "Storage, maintenance, and rotation of art pieces",
            verbatim: false,
          },
          hero_image: {
            type: "image",
            image_url:
              "https://docs.slack.dev/img/guides/messaging/message-abstract.png",
            alt_text: "Sample hero image",
          },
          body: {
            type: "mrkdwn",
            text: "Green badge required to gain access.",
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
              action_id: "button_action_2",
            },
          ],
        },
        {
          type: "card",
          block_id: "carousel-card-3",
          icon: {
            type: "image",
            image_url: "https://docs.slack.dev/img/logos/slackbot.png",
            alt_text: "Icon",
          },
          title: {
            type: "mrkdwn",
            text: "Wellness Center",
            verbatim: false,
          },
          subtitle: {
            type: "mrkdwn",
            text: "Wellness sessions",
            verbatim: false,
          },
          hero_image: {
            type: "image",
            image_url:
              "https://docs.slack.dev/img/guides/surfaces/modals/modal-abstract.png",
            alt_text: "Sample hero image",
          },
          body: {
            type: "mrkdwn",
            text: "Please take a seat in the waiting room until called.",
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
              action_id: "button_action_3",
            },
          ],
        },
      ],
    };
    assert.deepStrictEqual(block, expected);
  });
});
