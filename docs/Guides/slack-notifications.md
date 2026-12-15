---
sidebar_label: Slack notifications
sidebar_position: 11
---

# Get Slack notifications for support access

Connect a Slack channel and your team sees support-access activity as it happens — a customer granting access, a teammate logging in, a grant ending — without anyone watching the dashboard.

## 1. Find Slack notifications in Settings

In the TrustedLogin app, click **Settings** in the sidebar and scroll to [**Slack notifications**](https://app.trustedlogin.com/admin/team-settings#slack). Connecting a channel gets you a message when a customer grants support access, the first time your team logs in with a grant, and when access ends.

Only your team's activity is delivered — never anyone else's.

![The Slack notifications section in Settings, before a webhook is connected.](../../static/img/guides/slack-notifications/01-find-slack-notifications-in-team-settings.png)


## 2. Create an incoming webhook in Slack

An incoming webhook is an address that lets TrustedLogin post to one channel in your Slack workspace. You create it in Slack:

1. Go to [api.slack.com/apps](https://api.slack.com/apps) and click **Create New App**. Give the app a name, such as "TrustedLogin", and pick your workspace.
2. In the app's settings, open **Incoming Webhooks** and turn on **Activate Incoming Webhooks**.
3. Click **Add New Webhook to Workspace**.
4. Pick the channel for the notifications and click **Authorize**. To use a private channel, you need to be in it already.
5. Under **Webhook URLs for Your Workspace**, copy the new URL.

Some workspaces only let an admin add apps. If yours does, Slack asks you to request approval first. Slack's [incoming webhooks guide](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/) has more detail.

## 3. Paste your incoming webhook URL

Back in TrustedLogin, paste the URL into **Slack webhook URL** and click **Connect Slack**. It always starts with `https://hooks.slack.com/services/`.

Treat the URL like a password — anyone who has it can post into your channel. TrustedLogin stores it encrypted and never shows it again.

![Paste your incoming webhook URL](../../static/img/guides/slack-notifications/02-paste-your-incoming-webhook-url.png)


## 4. Connected — the URL stays secret

Once connected, the section shows only the last few characters of your webhook URL. The full URL is never displayed again, even to you — if you lose it, create a new webhook in Slack and use **Replace webhook**.

![Connected — the URL stays secret](../../static/img/guides/slack-notifications/03-connected-the-url-stays-secret.png)


## 5. Delivery status at a glance

After each notification, the section shows when the last one was delivered. If Slack ever stops accepting messages — for example, the webhook was deleted in Slack — the status turns into a warning with the reason.

![Delivery status at a glance](../../static/img/guides/slack-notifications/04-delivery-status-at-a-glance.png)


## 6. When Slack says no

**Send test message** posts a real message through your webhook so you can confirm the connection works before relying on it. If Slack rejects it — shown here with a webhook Slack no longer recognizes — you get the reason immediately, and the status line below the connection keeps showing it until a delivery succeeds.

![When Slack says no](../../static/img/guides/slack-notifications/05-when-slack-says-no.png)


## 7. The failure reason stays visible

A failed delivery never blocks support access — grants, logins, and revocations continue as normal. The warning is informational: paste a fresh webhook URL or check the channel in Slack, then send another test message.

![The failure reason stays visible](../../static/img/guides/slack-notifications/06-the-failure-reason-stays-visible.png)


## 8. Disconnecting

**Remove** disconnects Slack immediately and deletes the stored webhook URL. Notifications stop; nothing else about your team changes. To make sure nothing else can use the URL, delete the webhook in Slack too.

![Disconnecting](../../static/img/guides/slack-notifications/07-disconnecting.png)


## FAQ

**Who on my team can set this up?**

Only team **owners** and **admins** see Settings, so only they can connect, test, replace, or remove the Slack webhook. A regular member who follows the settings URL directly is turned away with a "not authorized" page — the webhook URL is never sent to their browser.

## What gets posted

- **Access granted** — a customer created a support grant, with the site and expiry.
- **Support log-in** — the first time someone on your team logs in with a grant.
- **Access ended** — a grant was revoked or expired.

Messages contain the customer site URL and nothing sensitive — no credentials, no tokens.

## Security notes

- The webhook URL is stored encrypted and only ever displayed masked.
- Only URLs on `hooks.slack.com` are accepted.
- Slack being down or the webhook being revoked never affects support access itself.
