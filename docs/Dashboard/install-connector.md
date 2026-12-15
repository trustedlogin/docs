---
sidebar_label: Install the Connector
sidebar_position: 2
description: Install the TrustedLogin Connector plugin on your own WordPress site and connect it to your TrustedLogin team.
---

# Install the Connector and connect your team

The Connector is a WordPress plugin for your own site, where your support team works. It connects that site to your TrustedLogin team so your team can log in to customer sites.

To set it up, you copy your API keys from the TrustedLogin Dashboard and paste them into the plugin.

## 1. Open your team settings

Sign in at [app.trustedlogin.com](https://app.trustedlogin.com) and click **Settings** in the sidebar. The [Team settings](team-settings.md) guide explains everything on this page.

![The Settings page in the TrustedLogin Dashboard, with the Team identity and API credentials sections.](/img/guides/install-connector/01-open-team-settings.png)

## 2. Fill in your team identity

- **Name**: what your customers see when they grant you access. Use one they'll recognize, usually your product's name.
- **REST API endpoint**: the address of the WordPress site where you run the Connector, with `/wp-json/` at the end. If the site is `https://support.example.com`, enter `https://support.example.com/wp-json/`.
- **Support URL**: the address of your help desk or contact page.

Click **Save identity**.

![The Team identity section with the Name, REST API endpoint, and Support URL fields filled in.](/img/guides/install-connector/02-team-identity.png)

## 3. Find your API credentials

Scroll down to **API credentials**. You'll paste these values into the Connector, so keep this tab open:

1. **Team ID**: the number that identifies your team. It's safe to share.
2. **API Key**: the public key for your team. It's safe to share.
3. **Private Key**: the secret key for your team. Treat it like a password, because anyone who has it can connect sites on your team's behalf.

![The API credentials section, with numbers marking the Team ID, API Key, and Private Key.](/img/guides/install-connector/03-api-credentials.png)

## 4. Install the Connector plugin

1. On the WordPress site where your support team works, search for **TrustedLogin Connector** on the page for adding plugins. You can also [download it from WordPress.org](https://wordpress.org/plugins/trustedlogin-connector/) and upload the zip file.
2. Install and activate the plugin.
3. Click **TrustedLogin** in the WordPress sidebar. You'll see a form titled **Create your first team**.

![The Create your first team form in WordPress.](/img/guides/install-connector/04-onboarding.png)

## 5. Paste your API credentials

The Connector uses different names for two of the values:

1. **Account ID**: paste your **Team ID**.
2. **Public Key**: paste your **API Key**.
3. **Private Key**: paste your **Private Key**.

![The Connector form with the Account ID, Public Key, and Private Key filled in.](/img/guides/install-connector/05-paste-credentials.png)

## 6. Choose who can provide support

Under **What Roles Provide Support?**, pick the WordPress roles that can log in to customer sites. **Administrator** is already picked, which works well for a small team. For a larger team, you can create a separate role for support staff and pick that.

If you pick another role, such as **Editor**, a message says that it can't sign in to client sites yet. Click **Allow Editor to sign in** to give it the permission. The [Permissions](../Connector/permissions.md) guide explains what each permission allows.

![The form with Editor picked. A message says Editor can't sign in to client sites yet, above an Allow Editor to sign in button.](/img/guides/install-connector/06b-allow-role.png)

If you use Help Scout or FreeScout, pick it under **Help Desk**. You can skip this and change it later.

![The What Roles Provide Support? field in the Connector form, with Administrator picked.](/img/guides/install-connector/06-support-roles.png)

## 7. Connect your team

Click **Continue**. When the keys are right, the Connector shows **All teams connected**.

![The Continue button at the bottom of the Connector form.](/img/guides/install-connector/07-click-continue.png)

## 8. Add TrustedLogin to your plugin or theme

Your customers need a **Grant Support Access** button in the plugin or theme they got from you. The [Client SDK guide](../Client/01-intro.md) shows how to add it.

When a customer grants you access, their site appears under **Sites** in the TrustedLogin Dashboard.

## If the connection fails

If the form clears when you click **Continue** and no team is saved, the plugin is version 2.0.4 or earlier. Update it to 2.1.0 or later, then fill in the form again.

If the form stays filled in and says "The team was not saved", read the reason under the message. Then check these:

1. Check that the **REST API endpoint** in your TrustedLogin settings ends with `/wp-json/`. This is the most common cause.
2. Check for a space before or after each key you pasted.
3. Check that TrustedLogin can reach your site from the internet. A site behind a VPN or a firewall won't connect.

The [Connector troubleshooting guide](../Connector/troubleshooting.md) covers other causes.
