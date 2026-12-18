---
sidebar_label: Slack notifications
sidebar_position: 11
description: Post a message in your Slack channel when a customer grants support access, when your team first logs in, and when access ends.
---

# Get Slack notifications for support access

Connect a Slack channel, and TrustedLogin posts a message there when:

- A customer grants your team support access.
- Someone on your team logs in with that access for the first time.
- The access expires or is revoked.

Each message includes the address of the customer's site. TrustedLogin only sends messages about your own team.

The message about new access also says when the access ends, and has:

- A **Click to log in** button. It opens the **Access Key Log-In** page on the WordPress site where you run the Connector, with the access key filled in. You still need to be logged in there, with a role that can provide support.
- The access key, so you can copy it.

![The message Slack shows when a customer grants support access, with the site, when access ends, a Click to log in button, and the access key.](/img/guides/slack-notifications/00-new-access-message.png)

The access key stops working when the access ends. If TrustedLogin can't read the key when it sends the message, the message arrives without the button and the key.

Team **owners** and **admins** can set this up. Slack notifications come with the Growth, Scale, and Enterprise [plans](change-plan.md#what-each-plan-includes). [Older plans](change-plan.md#if-youre-on-an-older-plan) have them too.

## 1. Open Slack notifications

In the TrustedLogin Dashboard, click **Settings** in the sidebar and scroll to [**Slack notifications**](https://app.trustedlogin.com/admin/team-settings#slack).

![The Slack notifications section in Settings, with an empty Slack webhook URL field and a Connect Slack button.](/img/guides/slack-notifications/01-slack-section.png)

## 2. Create an incoming webhook in Slack

An incoming webhook is an address that lets TrustedLogin post to one channel in your Slack workspace. You create it in Slack:

1. Go to [api.slack.com/apps](https://api.slack.com/apps) and click **Create New App**. Give the app a name, such as "TrustedLogin", and pick your workspace.
2. In the app's settings, open **Incoming Webhooks** and turn on **Activate Incoming Webhooks**.
3. Click **Add New Webhook to Workspace**.
4. Pick a channel that only your support team can read, because the messages include access keys. Then click **Authorize**. To use a private channel, you need to be in it already.
5. Under **Webhook URLs for Your Workspace**, copy the new URL.

Some workspaces only let admins add apps. If yours is one of them, Slack asks you to request approval first. Slack's [incoming webhooks guide](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/) has more detail.

## 3. Connect Slack

Go back to TrustedLogin, paste the URL into **Slack webhook URL**, and click **Connect Slack**. The URL starts with `https://hooks.slack.com/services/`.

![The Slack webhook URL field with a URL pasted in.](/img/guides/slack-notifications/02-webhook-url.png)

Treat the URL like a password, because anyone who has it can post in your channel. TrustedLogin encrypts it and only shows you the last few characters. If you lose the URL, create a new webhook in Slack.

## 4. Send a test message

Click **Send test message**, then check your Slack channel for the message.

![The connected webhook, with Send test message and Remove buttons.](/img/guides/slack-notifications/03-connected.png)

This section always shows when the last message was delivered.

![The connected webhook, showing "Last delivered 2 hours ago."](/img/guides/slack-notifications/04-last-delivery.png)

## When Slack rejects a message

If Slack rejects your test message, TrustedLogin shows the reason Slack gave. In this example, the webhook was deleted in Slack:

![An error titled "Slack rejected the message", with Slack's answer, "no_team".](/img/guides/slack-notifications/05-slack-rejected-the-message.png)

The reason also shows in the Slack notifications section until a message is delivered.

![The Slack notifications section, showing that the last delivery failed with HTTP 404: no_team.](/img/guides/slack-notifications/06-last-delivery-failed.png)

To fix it:

1. Check that the channel and the webhook still exist in Slack.
2. If the webhook is gone, create a new one, paste its URL into **Replace webhook URL**, and click **Replace webhook**.
3. Click **Send test message** again.

Your team can still log in to customer sites while Slack notifications are failing.

## Disconnect Slack

Click **Remove**. TrustedLogin deletes the webhook URL and stops sending messages. Your other settings stay the same.

Delete the webhook in Slack too, so that nobody else can use the URL.

![The Slack notifications section after Slack is disconnected, with an empty Slack webhook URL field.](/img/guides/slack-notifications/07-removed.png)
