/**
 * Displays authentication provider information, including its icon, name, and connection state.
 *
 * @see {@link https://docs.slack.dev/reference/block-kit/blocks/auth-provider-block/}
 */

/**
 * An auth provider block for a connected account.
 *
 * @returns {import('@slack/types').AuthProviderBlock}
 */
export function example01() {
  /**
   * @type {import('@slack/types').AuthProviderBlock}
   */
  const block = {
    type: "auth_provider",
    value: "borant",
    name: {
      type: "plain_text",
      text: "Borant",
    },
    description: {
      type: "plain_text",
      text: "Get updates from Borant in Slack.",
    },
    is_connected: true,
    icon_url: "https://docs.slack.dev/img/logos/parrot.png",
    disconnect_url: "https://accounts.example.com/disconnect",
    connected_identity: {
      type: "plain_text",
      text: "zev@example.com",
    },
    connected_context: {
      type: "plain_text",
      text: "Borant Corp workspace",
    },
    accessory: {
      type: "overflow",
      action_id: "borant_manage",
      options: [
        {
          text: {
            type: "plain_text",
            text: "Switch accounts",
          },
          value: "switch_accounts",
        },
      ],
    },
  };
  return block;
}
