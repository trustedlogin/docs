---
sidebar_label: Rotate API keys
sidebar_position: 10
description: Replace your team's API Key and Private Key in the TrustedLogin app, and update the plugins that use them.
---

# Rotate your API keys

Rotating replaces your team's API Key and Private Key with new ones. Do it if a key may have leaked, or when someone who had the keys leaves your team.

:::warning
The old keys stop working as soon as you rotate. Support access fails until you update every plugin that uses them: the TrustedLogin Connector, and any plugin or theme of yours with the API Key built in. If your API Key ships inside a product, have the update ready to release before you rotate.
:::

## 1. Open API credentials

Click **Settings** in the sidebar and scroll to [**API credentials**](https://app.trustedlogin.com/admin/team-settings). Team **owners** and **admins** can rotate keys.

![The API credentials section in Settings, with the Rotate keys button below the Private Key.](/img/guides/regenerate-api-keys/01-api-credentials.png)

## 2. Rotate the keys

Click **Rotate keys**. TrustedLogin asks you to confirm. Click **Rotate keys** again to go ahead, or **Keep current keys** to leave them alone.

When the new keys are ready, you'll see "New keys created." The **Team ID** stays the same.

![The confirmation box, titled "Rotate this team's keys?", with Keep current keys and Rotate keys buttons.](/img/guides/regenerate-api-keys/02-confirm-rotation.png)

## 3. Update the Connector plugin

In the WordPress site where the Connector runs, open **TrustedLogin** and click **Edit** next to your team. Paste in the new keys and save:

- **API Key** goes in **Public Key**.
- **Private Key** goes in **Private Key**.

When the keys are right, the Connector shows **All teams connected**. If it doesn't, check for a space before or after either key.

## 4. Update your plugin or theme

Replace the old API Key in the [Client SDK configuration](../Client/configuration.md) of each plugin or theme that uses this team, then release the update. Never put the Private Key in a plugin or theme you ship.

## 5. Check that access works

Open **Sites** and [log in to a customer site](log-in-to-site.md). Then delete any saved copies of the old keys, so nobody pastes them by mistake.
