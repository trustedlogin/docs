---
sidebar_label: Team settings
sidebar_position: 3
description: Learn what each section of the Settings page in the TrustedLogin Dashboard does, including API keys, webhooks, Slack, and pausing support access.
---

# Team settings

Use the **Settings** page to change your team's name, find your API keys, set up notifications, and pause support access.

To open it, sign in and click **Settings** in the sidebar, or go straight to [app.trustedlogin.com/admin/team-settings](https://app.trustedlogin.com/admin/team-settings). Only team **owners** and **admins** can see it.

If you're on more than one team, each team has its own settings. The team name at the top of the page shows which one you're changing. [Switch teams](switch-team.md) if it's the wrong one.

![The Settings page in the TrustedLogin Dashboard, with Settings selected in the sidebar and the Team identity section open.](/img/guides/team-settings/01-settings.png)

## Team identity

- **Name**: your team's name. Use one your customers will recognize, usually your product's name.
- **REST API endpoint**: the REST API address of the WordPress site where you run the TrustedLogin Connector plugin. If that site is `https://support.example.com`, enter `https://support.example.com/wp-json/`.
- **Support URL**: the address of your support page.

Click **Save identity** when you're done.

![The Team identity section, with Name, REST API endpoint, and Support URL fields and a Save identity button.](/img/guides/team-settings/02-team-identity.png)

## API credentials

These three values connect the Connector plugin to your team. The Connector uses different names for them:

| In the TrustedLogin Dashboard | In the Connector plugin |
| --- | --- |
| **Team ID** | Account ID |
| **API Key** | Public Key |
| **Private Key** | Private Key |

Treat the **Private Key** like a password: anyone who has it can connect sites on your team's behalf. The Team ID and API Key are safe to share.

- [Install the Connector and connect your team](install-connector.md) shows where to paste each value.
- **Rotate keys** replaces the API Key and Private Key. The old ones stop working right away, so read [Rotate your API keys](rotate-api-keys.md) first.
- **Email to my developer** opens an email with setup instructions. It leaves out the Private Key, so your developer needs to sign in to copy it.

![The API credentials section, with the Team ID, API Key, and Private Key, and the Rotate keys and Email to my developer buttons.](/img/guides/team-settings/03-api-credentials.png)

## Webhook URL

This section is optional. Enter an address to send TrustedLogin events to another service, such as Zapier or your own site. TrustedLogin sends an event when a customer grants, extends, or revokes access, and when your team logs in.

The address must start with `https://`. Click **Save webhook URL** to turn it on. To turn it off, clear the field and save again.

[Webhooks in the Client SDK docs](../Client/configuration.md#webhooks) lists the data in each event. To get messages in Slack, use [Slack notifications](#slack-notifications).

![The Webhook URL section, with one field and a Save webhook URL button.](/img/guides/team-settings/04-webhook-url.png)

## Slack notifications

This section is optional. Connect Slack to get a message in your channel when a customer grants support access, when your team first logs in, and when access ends.

Follow [Get Slack notifications for support access](slack-notifications.md) to set it up. It needs the Growth plan or higher.

## Activity emails

Choose whether TrustedLogin emails your team about support logins and lockdowns, and whether those emails hide your customers' site addresses. [Choose your email notifications](email-notifications.md#change-emails-for-your-whole-team) explains each setting.

## Team status

Click **Pause team** to block all support logins for your team. Your keys, settings, and sites are kept. Click **Unpause team** when you want to turn logins back on.

![The Team status section, showing the team is active, with a Pause team button.](/img/guides/team-settings/05-team-status.png)

## Danger zone

**Delete team** permanently deletes the team and revokes access to all of its sites. You can't undo it. If you only want to stop logins for a while, pause the team.

You need at least one team, so the button is off when this is your only one.
