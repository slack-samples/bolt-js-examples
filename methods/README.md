# Methods

An interface for querying information from and enacting change in a Slack workspace.

Read the [docs](https://docs.slack.dev/apis/web-api/) for explanations of concepts, or explore [reference](https://docs.slack.dev/reference/methods) pages for specific functionalities.

## Making a request

```sh
$ cd src/chat  # Navigate to a method family
$ slack install --environment local  # Create an app
$ vim chat-post-message.js  # Edit arguments
$ export SLACK_TOKEN=xoxb-example  # Set if unchanged
$ slack run chat-post-message.js  # Make the request
```

## What's on call

### admin

- **[admin.analytics.channels.activity](https://docs.slack.dev/reference/methods/admin.analytics.channels.activity)**: Retrieves activity metrics for each channel of an organization or workspace for one day. Returns the same metrics as the channel analytics dashboard, sorted by channel ID. [Implementation](./src/admin/analytics/channels/admin-analytics-channels-activity.js).
- **[admin.analytics.channels.metadata](https://docs.slack.dev/reference/methods/admin.analytics.channels.metadata)**: Retrieves metadata for each channel of an organization or workspace: name, topic, purpose, sharing, and member counts as of the latest day with analytics data. Sorted by channel ID, with optional search by name. [Implementation](./src/admin/analytics/channels/admin-analytics-channels-metadata.js).
- **[admin.analytics.slackbot.skills](https://docs.slack.dev/reference/methods/admin.analytics.slackbot.skills)**: Retrieve per-user Slackbot skill usage for an Enterprise organization on a single date, returned as paginated JSON. [Implementation](./src/admin/analytics/slackbot/admin-analytics-slackbot-skills.js).
- **[admin.analytics.slackbot.tools](https://docs.slack.dev/reference/methods/admin.analytics.slackbot.tools)**: Retrieve per-user Slackbot tool usage for an Enterprise organization on a single date, returned as paginated JSON. [Implementation](./src/admin/analytics/slackbot/admin-analytics-slackbot-tools.js).
- **[admin.apps.mcp.servers.list](https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.list)**: List third-party app MCP servers approved for an organization. [Implementation](./src/admin/apps/mcp/servers/admin-apps-mcp-servers-list.js).
- **[admin.apps.mcp.servers.permissions.list](https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.permissions.list)**: List MCP servers for an app with their access control permissions. [Implementation](./src/admin/apps/mcp/servers/permissions/admin-apps-mcp-servers-permissions-list.js).
- **[admin.apps.mcp.servers.permissions.set](https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.permissions.set)**: Set the access control permission for who can use an MCP server. [Implementation](./src/admin/apps/mcp/servers/permissions/admin-apps-mcp-servers-permissions-set.js).
- **[admin.conversations.createForObjects](https://docs.slack.dev/reference/methods/admin.conversations.createForObjects)**: Create a Salesforce channel for the corresponding object provided. [Implementation](./src/admin/conversations/admin-conversations-create-for-objects.js).
- **[admin.conversations.linkObjects](https://docs.slack.dev/reference/methods/admin.conversations.linkObjects)**: Link a Salesforce record to a channel. [Implementation](./src/admin/conversations/admin-conversations-link-objects.js).
- **[admin.conversations.unlinkObjects](https://docs.slack.dev/reference/methods/admin.conversations.unlinkObjects)**: Unlink a Salesforce record from a channel. [Implementation](./src/admin/conversations/admin-conversations-unlink-objects.js).
- **[admin.slackbot.skills.list](https://docs.slack.dev/reference/methods/admin.slackbot.skills.list)**: Lists metadata for skills owned by the organization, including invite-only skills. [Implementation](./src/admin/slackbot/skills/admin-slackbot-skills-list.js).
- **[admin.slackbot.skills.publish](https://docs.slack.dev/reference/methods/admin.slackbot.skills.publish)**: Publishes Slackbot skills to an organization's catalog. [Implementation](./src/admin/slackbot/skills/admin-slackbot-skills-publish.js).
- **[admin.slackbot.skills.setAutoEnabled](https://docs.slack.dev/reference/methods/admin.slackbot.skills.setAutoEnabled)**: Sets who a Slackbot skill is automatically turned on for. [Implementation](./src/admin/slackbot/skills/admin-slackbot-skills-set-auto-enabled.js).
- **[admin.slackbot.skills.unpublish](https://docs.slack.dev/reference/methods/admin.slackbot.skills.unpublish)**: Removes Slackbot skills from the org catalog, preserving access, libraries, and deployments. [Implementation](./src/admin/slackbot/skills/admin-slackbot-skills-unpublish.js).

### agents

- **[agents.conversations.archive](https://docs.slack.dev/reference/methods/agents.conversations.archive)**: Archive a code channel. [Implementation](./src/agents/conversations/agents-conversations-archive.js).
- **[agents.conversations.create](https://docs.slack.dev/reference/methods/agents.conversations.create)**: Create a dedicated code channel for an agent session. [Implementation](./src/agents/conversations/agents-conversations-create.js).
- **[agents.conversations.getCanvas](https://docs.slack.dev/reference/methods/agents.conversations.getCanvas)**: Fetch a canvas attached to a code channel. [Implementation](./src/agents/conversations/agents-conversations-get-canvas.js).
- **[agents.conversations.listViews](https://docs.slack.dev/reference/methods/agents.conversations.listViews)**: List the views currently attached to a code channel. [Implementation](./src/agents/conversations/agents-conversations-list-views.js).
- **[agents.conversations.removeView](https://docs.slack.dev/reference/methods/agents.conversations.removeView)**: Remove a view from a code channel. [Implementation](./src/agents/conversations/agents-conversations-remove-view.js).
- **[agents.conversations.setCanvasContent](https://docs.slack.dev/reference/methods/agents.conversations.setCanvasContent)**: Replace the full markdown content of a plan canvas attached to a code channel. [Implementation](./src/agents/conversations/agents-conversations-set-canvas-content.js).
- **[agents.conversations.setCommands](https://docs.slack.dev/reference/methods/agents.conversations.setCommands)**: Register the set of agent-defined slash commands for the calling agent in a code channel. [Implementation](./src/agents/conversations/agents-conversations-set-commands.js).
- **[agents.conversations.setProperties](https://docs.slack.dev/reference/methods/agents.conversations.setProperties)**: Set properties on a code channel. [Implementation](./src/agents/conversations/agents-conversations-set-properties.js).
- **[agents.conversations.setView](https://docs.slack.dev/reference/methods/agents.conversations.setView)**: Create or update a view in a code channel. [Implementation](./src/agents/conversations/agents-conversations-set-view.js).
- **[agents.sessions.rename](https://docs.slack.dev/reference/methods/agents.sessions.rename)**: Rename an agent session. [Implementation](./src/agents/sessions/agents-sessions-rename.js).
- **[agents.sessions.setStatus](https://docs.slack.dev/reference/methods/agents.sessions.setStatus)**: Set an agent session's lifecycle status, creating the session if needed. [Implementation](./src/agents/sessions/agents-sessions-set-status.js).

### apps

- **[apps.auth.external.delete](https://docs.slack.dev/reference/methods/apps.auth.external.delete)**: Delete external auth tokens only on the Slack side. [Implementation](./src/apps/auth/external/apps-auth-external-delete.js).
- **[apps.auth.external.get](https://docs.slack.dev/reference/methods/apps.auth.external.get)**: Get the access token for the provided token ID. [Implementation](./src/apps/auth/external/apps-auth-external-get.js).
- **[apps.collaborators.add](https://docs.slack.dev/reference/methods/apps.collaborators.add)**: Add a collaborator to a managed app. [Implementation](./src/apps/collaborators/apps-collaborators-add.js).
- **[apps.collaborators.list](https://docs.slack.dev/reference/methods/apps.collaborators.list)**: List collaborators for a managed app. [Implementation](./src/apps/collaborators/apps-collaborators-list.js).
- **[apps.collaborators.remove](https://docs.slack.dev/reference/methods/apps.collaborators.remove)**: Remove a collaborator from a managed app. [Implementation](./src/apps/collaborators/apps-collaborators-remove.js).
- **[apps.connectManager](https://docs.slack.dev/reference/methods/apps.connectManager)**: Connect an existing app to the calling manager app so the manager app can configure it. The calling user must be an owner of the app being connected. [Implementation](./src/apps/apps-connect-manager.js).
- **[apps.disconnectManager](https://docs.slack.dev/reference/methods/apps.disconnectManager)**: Disconnect the manager app from a managed app so it is no longer managed. The managed app's developer regains full control. [Implementation](./src/apps/apps-disconnect-manager.js).
- **[apps.icon.set](https://docs.slack.dev/reference/methods/apps.icon.set)**: Sets the app icon. [Implementation](./src/apps/icon/apps-icon-set.js).
- **[apps.managed.permissions.set](https://docs.slack.dev/reference/methods/apps.managed.permissions.set)**: Set who can interact with a managed app. Lets the builder who created a managed app on a partner platform configure the app's permissions, using a user token or bot token from the manager app. Permissions can only be set before the app is installed: if the app is already installed, this method makes no change and returns the app's current permissions. [Implementation](./src/apps/managed/permissions/apps-managed-permissions-set.js).
- **[apps.managed.teamAccess.revoke](https://docs.slack.dev/reference/methods/apps.managed.teamAccess.revoke)**: Revoke a managed app's access to workspaces in an org. The app stays installed on the org, and only the workspace grants named in `team_ids` are removed. [Implementation](./src/apps/managed/teamAccess/apps-managed-team-access-revoke.js).
- **[apps.managedInstall](https://docs.slack.dev/reference/methods/apps.managedInstall)**: Install a managed app on behalf of a manager app. [Implementation](./src/apps/apps-managed-install.js).

### assistant

- **[assistant.search.context](https://docs.slack.dev/reference/methods/assistant.search.context)**: Searches messages, files, channels and users across your Slack organization. [Implementation](./src/assistant/search/assistant-search-context.js).
- **[assistant.search.info](https://docs.slack.dev/reference/methods/assistant.search.info)**: Returns search capabilities on a given team. [Implementation](./src/assistant/search/assistant-search-info.js).
- **[assistant.threads.setStatus](https://docs.slack.dev/reference/methods/assistant.threads.setStatus)**: Set the status for an AI assistant thread. [Implementation](./src/assistant/threads/assistant-threads-set-status.js).
- **[assistant.threads.setTitle](https://docs.slack.dev/reference/methods/assistant.threads.setTitle)**: Set the title for the given assistant thread. [Implementation](./src/assistant/threads/assistant-threads-set-title.js).

### blocks

- **[blocks.validate](https://docs.slack.dev/reference/methods/blocks.validate)**: Validates blocks, messages, and views Block Kit JSON payloads. [Implementation](./src/blocks/blocks-validate.js).

### bookmarks

- **[bookmarks.add](https://docs.slack.dev/reference/methods/bookmarks.add)**: Add bookmark to a channel. [Implementation](./src/bookmarks/bookmarks-add.js).
- **[bookmarks.edit](https://docs.slack.dev/reference/methods/bookmarks.edit)**: Edit bookmark. [Implementation](./src/bookmarks/bookmarks-edit.js).
- **[bookmarks.list](https://docs.slack.dev/reference/methods/bookmarks.list)**: List bookmark for the channel. [Implementation](./src/bookmarks/bookmarks-list.js).
- **[bookmarks.remove](https://docs.slack.dev/reference/methods/bookmarks.remove)**: Remove bookmark from the channel. [Implementation](./src/bookmarks/bookmarks-remove.js).

### canvases

- **[canvases.create](https://docs.slack.dev/reference/methods/canvases.create)**: Create canvas for a user. [Implementation](./src/canvases/canvases-create.js).
- **[canvases.getContent](https://docs.slack.dev/reference/methods/canvases.getContent)**: Get the content of a canvas as markdown (default) or HTML. [Implementation](./src/canvases/canvases-get-content.js).

### chat

- **[chat.appendStream](https://docs.slack.dev/reference/methods/chat.appendStream)**: Appends text to an existing streaming conversation. [Implementation](./src/chat/chat-append-stream.js).
- **[chat.postMessage](https://docs.slack.dev/reference/methods/chat.postmessage)**: Sends a message to a channel. [Implementation](./src/chat/chat-post-message.js).
- **[chat.startStream](https://docs.slack.dev/reference/methods/chat.startStream)**: Starts a new streaming conversation. [Implementation](./src/chat/chat-start-stream.js).
- **[chat.stopStream](https://docs.slack.dev/reference/methods/chat.stopStream)**: Stops a streaming conversation. [Implementation](./src/chat/chat-stop-stream.js).

### entity

- **[entity.acknowledgeCommentAction](https://docs.slack.dev/reference/methods/entity.acknowledgeCommentAction)**: Acknowledge a comment mutation (edit, delete, or post) on a work object entity. Apps call this endpoint to confirm they have processed a comment action, and the backend emits a dedicated RTM event to the user. [Implementation](./src/entity/entity-acknowledge-comment-action.js).
- **[entity.presentComments](https://docs.slack.dev/reference/methods/entity.presentComments)**: Provide comments for work objects. Apps call this endpoint to send per-user flexpane comment data to the client. [Implementation](./src/entity/entity-present-comments.js).

### functions

- **[functions.distributions.permissions.add](https://docs.slack.dev/reference/methods/functions.distributions.permissions.add)**: Grant users access to a custom slack function if its permission_type is set to named_entities. [Implementation](./src/functions/distributions/permissions/functions-distributions-permissions-add.js).
- **[functions.distributions.permissions.list](https://docs.slack.dev/reference/methods/functions.distributions.permissions.list)**: List the access type of a custom slack function and include the users, team or org ids with access if its permission_type is set to named_entities. [Implementation](./src/functions/distributions/permissions/functions-distributions-permissions-list.js).
- **[functions.distributions.permissions.remove](https://docs.slack.dev/reference/methods/functions.distributions.permissions.remove)**: Revoke user access to a custom slack function if permission_type set to named_entities. [Implementation](./src/functions/distributions/permissions/functions-distributions-permissions-remove.js).
- **[functions.distributions.permissions.set](https://docs.slack.dev/reference/methods/functions.distributions.permissions.set)**: Set the access type of a custom slack function and define the users, team or org ids to be granted access if permission_type is set to named_entities. [Implementation](./src/functions/distributions/permissions/functions-distributions-permissions-set.js).
- **[functions.workflows.steps.list](https://docs.slack.dev/reference/methods/functions.workflows.steps.list)**: List the steps of a specific function of a workflow's versions. [Implementation](./src/functions/workflows/steps/functions-workflows-steps-list.js).
- **[functions.workflows.steps.responses.export](https://docs.slack.dev/reference/methods/functions.workflows.steps.responses.export)**: Download form responses of a workflow. [Implementation](./src/functions/workflows/steps/responses/functions-workflows-steps-responses-export.js).

### oauth

- **[oauth.v2.access](https://docs.slack.dev/reference/methods/oauth.v2.access)**: Exchanges a temporary OAuth verifier code for an access token. [Implementation](./src/oauth/v2/oauth-v2-access.js).
- **[oauth.v2.beginShortTokenRotation](https://docs.slack.dev/reference/methods/oauth.v2.beginShortTokenRotation)**: Call this to rotate the secret on an old API token with a short secret. Must be paired with a call to oauth.v2.completeShortTokenRotation to confirm the change. [Implementation](./src/oauth/v2/oauth-v2-begin-short-token-rotation.js).
- **[oauth.v2.completeShortTokenRotation](https://docs.slack.dev/reference/methods/oauth.v2.completeShortTokenRotation)**: Call this to finish rotating the secret on an old API token with a short secret. Must be paired with a call to oauth.v2.beginShortTokenRotation to start the process. [Implementation](./src/oauth/v2/oauth-v2-complete-short-token-rotation.js).
- **[oauth.v2.user.access](https://docs.slack.dev/reference/methods/oauth.v2.user.access)**: Exchanges a temporary OAuth verifier code for a user access token. [Implementation](./src/oauth/v2/user/oauth-v2-user-access.js).

### slackbot

- **[slackbot.feedback.list](https://docs.slack.dev/reference/methods/slackbot.feedback.list)**: List the feedback people gave Slackbot in this org, newest first. Only the last 30 days are kept. [Implementation](./src/slackbot/feedback/slackbot-feedback-list.js).
- **[slackbot.skillSets.create](https://docs.slack.dev/reference/methods/slackbot.skillSets.create)**: Creates an empty, private Slackbot skill set and attempts to add it to the caller's library. [Implementation](./src/slackbot/skillSets/slackbot-skill-sets-create.js).
- **[slackbot.skillSets.delete](https://docs.slack.dev/reference/methods/slackbot.skillSets.delete)**: Deletes a Slackbot skill set. The skills in it, and their library entries, are kept. [Implementation](./src/slackbot/skillSets/slackbot-skill-sets-delete.js).
- **[slackbot.skillSets.info](https://docs.slack.dev/reference/methods/slackbot.skillSets.info)**: Returns one Slackbot skill set and the skills in it, in display order. [Implementation](./src/slackbot/skillSets/slackbot-skill-sets-info.js).
- **[slackbot.skillSets.items.add](https://docs.slack.dev/reference/methods/slackbot.skillSets.items.add)**: Adds skills to a Slackbot skill set. [Implementation](./src/slackbot/skillSets/items/slackbot-skill-sets-items-add.js).
- **[slackbot.skillSets.items.remove](https://docs.slack.dev/reference/methods/slackbot.skillSets.items.remove)**: Removes skills from a Slackbot skill set. [Implementation](./src/slackbot/skillSets/items/slackbot-skill-sets-items-remove.js).
- **[slackbot.skillSets.library.add](https://docs.slack.dev/reference/methods/slackbot.skillSets.library.add)**: Adds a Slackbot skill set to the caller's library. [Implementation](./src/slackbot/skillSets/library/slackbot-skill-sets-library-add.js).
- **[slackbot.skillSets.library.remove](https://docs.slack.dev/reference/methods/slackbot.skillSets.library.remove)**: Removes a Slackbot skill set from the caller's library. [Implementation](./src/slackbot/skillSets/library/slackbot-skill-sets-library-remove.js).
- **[slackbot.skillSets.list](https://docs.slack.dev/reference/methods/slackbot.skillSets.list)**: Lists Slackbot skill sets from the caller's point of view. The skills in each set are not included. [Implementation](./src/slackbot/skillSets/slackbot-skill-sets-list.js).
- **[slackbot.skillSets.update](https://docs.slack.dev/reference/methods/slackbot.skillSets.update)**: Changes a Slackbot skill set's display name or description. [Implementation](./src/slackbot/skillSets/slackbot-skill-sets-update.js).
- **[slackbot.skills.create](https://docs.slack.dev/reference/methods/slackbot.skills.create)**: Creates a skill from markdown instructions, or turns an existing canvas the caller owns into a skill. [Implementation](./src/slackbot/skills/slackbot-skills-create.js).
- **[slackbot.skills.delete](https://docs.slack.dev/reference/methods/slackbot.skills.delete)**: Deletes a Slackbot skill and its canvas, and removes it from every library, skill set, and the org catalog. [Implementation](./src/slackbot/skills/slackbot-skills-delete.js).
- **[slackbot.skills.info](https://docs.slack.dev/reference/methods/slackbot.skills.info)**: Returns one Slackbot skill, including its instructions. [Implementation](./src/slackbot/skills/slackbot-skills-info.js).
- **[slackbot.skills.library.add](https://docs.slack.dev/reference/methods/slackbot.skills.library.add)**: Turns a skill on in the caller's personal library. [Implementation](./src/slackbot/skills/library/slackbot-skills-library-add.js).
- **[slackbot.skills.library.remove](https://docs.slack.dev/reference/methods/slackbot.skills.library.remove)**: Turns a skill off in the caller's personal library. [Implementation](./src/slackbot/skills/library/slackbot-skills-library-remove.js).
- **[slackbot.skills.list](https://docs.slack.dev/reference/methods/slackbot.skills.list)**: Lists Slackbot skills from the caller's point of view. Instructions are not included. [Implementation](./src/slackbot/skills/slackbot-skills-list.js).
- **[slackbot.skills.update](https://docs.slack.dev/reference/methods/slackbot.skills.update)**: Changes a Slackbot skill's instructions or metadata. Only the inputs you send are changed; a call that changes nothing succeeds without writing. [Implementation](./src/slackbot/skills/slackbot-skills-update.js).
- **[slackbot.traces.list](https://docs.slack.dev/reference/methods/slackbot.traces.list)**: List Slackbot traces in this org as OTLP JSON, oldest first. Only the last 30 days are kept. Traces are loaded once a day, so a trace can take up to a day to show up. When pulling on a schedule, leave a gap of a day or more between `until` and now. [Implementation](./src/slackbot/traces/slackbot-traces-list.js).

### todos

- **[todos.create](https://docs.slack.dev/reference/methods/todos.create)**: Creates a to-do for the calling user, either a free-text to-do or one sourced from a Slack message. [Implementation](./src/todos/todos-create.js).
- **[todos.list](https://docs.slack.dev/reference/methods/todos.list)**: Returns the user's to-dos, including messages and files they've saved to act on, manually created to-dos, and Salesforce task to-dos. [Implementation](./src/todos/todos-list.js).
- **[todos.update](https://docs.slack.dev/reference/methods/todos.update)**: Updates one of the user's to-dos: mark it complete, reschedule it, snooze it, or retitle a manual to-do. A Salesforce task to-do can only be snoozed or woken with this method. [Implementation](./src/todos/todos-update.js).

### workflows

- **[workflows.triggers.permissions.add](https://docs.slack.dev/reference/methods/workflows.triggers.permissions.add)**: Allows users to run a trigger that has its permission type set to named_entities. [Implementation](./src/workflows/triggers/permissions/workflows-triggers-permissions-add.js).
- **[workflows.triggers.permissions.list](https://docs.slack.dev/reference/methods/workflows.triggers.permissions.list)**: Returns the permission type of a trigger and if applicable, includes the entities that have been granted access. [Implementation](./src/workflows/triggers/permissions/workflows-triggers-permissions-list.js).
- **[workflows.triggers.permissions.remove](https://docs.slack.dev/reference/methods/workflows.triggers.permissions.remove)**: Revoke an entity's access to a trigger that has its permission type set to named_entities. [Implementation](./src/workflows/triggers/permissions/workflows-triggers-permissions-remove.js).
- **[workflows.triggers.permissions.set](https://docs.slack.dev/reference/methods/workflows.triggers.permissions.set)**: Set the permission type for who can run a trigger. [Implementation](./src/workflows/triggers/permissions/workflows-triggers-permissions-set.js).
