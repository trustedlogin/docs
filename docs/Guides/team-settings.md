---
sidebar_label: Team settings
sidebar_position: 3
description: What each section of the Settings page in the TrustedLogin app does, from your team's name and API keys to webhooks, Slack, and pausing support access.
---

# Team settings

The **Settings** page holds everything that belongs to your team: its name, its API keys, where notifications go, and whether support access is on.

To open it, sign in and click **Settings** in the sidebar, or go straight to [app.trustedlogin.com/admin/team-settings](https://app.trustedlogin.com/admin/team-settings). Only team **owners** and **admins** can see it.

If you're on more than one team, each team has its own settings. The team name at the top of the page shows which one you're changing. [Switch teams](switch-team.md) if it's the wrong one.

![The Settings page in the TrustedLogin app, with Settings selected in the sidebar and the Team identity section open.](/img/guides/team-settings/01-settings.png)

## Team identity

- **Name**: your team's name. Use one your customers will recognize, usually your product's name.
- **REST API endpoint**: the REST API address of the WordPress site where you run the TrustedLogin Connector plugin. If that site is `https://support.example.com`, enter `https://support.example.com/wp-json/`.
- **Support URL**: the address of your support page.

Click **Save identity** when you're done.

![The Team identity section, with Name, REST API endpoint, and Support URL fields and a Save identity button.](/img/guides/team-settings/02-team-identity.png)

## API credentials

These three values connect the Connector plugin to your team. The Connector uses different names for them:

| In the TrustedLogin app | In the Connector plugin |
| --- | --- |
| **Team ID** | Account ID |
| **API Key** | Public Key |
| **Private Key** | Private Key |

Treat the **Private Key** like a password: anyone who has it can connect sites on your team's behalf. The Team ID and API Key are safe to share.

- [Install the Connector and connect your team](install-connector.md) shows where to paste each value.
- **Rotate keys** replaces the API Key and Private Key. The old ones stop working right away, so read [Rotate your API keys](regenerate-api-keys.md) first.
- **Email to my developer** opens an email with setup instructions. It leaves out the Private Key, so your developer needs to sign in to copy it.

![The API credentials section, with the Team ID, API Key, and Private Key, and the Rotate keys and Email to my developer buttons.](/img/guides/team-settings/03-api-credentials.png)

## Webhook URL

Optional. Enter an address here to have TrustedLogin events sent to another service, such as Zapier or your own site. Events are sent when a customer grants, extends, or revokes access, and when your team logs in.

The address must start with `https://`. Click **Save webhook URL** to turn it on. To turn it off, clear the field and save again.

[Webhooks in the Client SDK docs](../Client/configuration.md#webhooks) lists the data each event sends. For messages in Slack, use **Slack notifications** instead.

![The Webhook URL section, with one field and a Save webhook URL button.](/img/guides/team-settings/04-webhook-url.png)

## Slack notifications

Optional. Posts a message in your Slack channel when a customer grants support access, the first time your team logs in with that grant, and when access ends.

[Get Slack notifications for support access](slack-notifications.md) covers the setup, including how to create the webhook in Slack.

## Team status

**Pause team** blocks all support logins for your team until you turn them back on. Your keys, settings, and sites stay as they are. Click **Unpause team** to allow logins again.

![The Team status section, showing the team is active, with a Pause team button.](/img/guides/team-settings/05-team-status.png)

## Danger zone

**Delete team** permanently deletes the team and revokes access to all of its sites. You can't undo it. To stop logins for a while, pause the team instead.

You need at least one team, so the button is off when this is your only one.
