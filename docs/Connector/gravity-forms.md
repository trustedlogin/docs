---
title: Gravity Forms Field
sidebar_position: 3
description: Add the TrustedLogin field to a Gravity Forms support form, so customers can give your team access to their WordPress site and you can log in from the entry.
---

# Gravity Forms Field

The Connector Plugin adds a **TrustedLogin** field to Gravity Forms. Add it to your support form, and customers can give your team access to their WordPress site while they ask for help. The form entry then has a button that logs you in to their site.

![A support form with an email field, a message box, and a Site URL field with a Grant Access button.](/img/connector/gravity-forms/form.png)

If your support form doesn't use Gravity Forms, use the [Grant Access Button](/grant-access) instead.

## What you need {#what-you-need}

- The latest version of the Connector Plugin, [connected to your team](/Dashboard/install-connector).
- Gravity Forms 2.9 or later, on the same WordPress site as the Connector Plugin.
- Your TrustedLogin **namespace**. This is the [`vendor/namespace`](/Client/configuration#vendor-namespace) value in your Client SDK configuration.
- A plugin or theme on the customer's site that includes the [Client SDK](/Client/intro), version 1.10.0 or later.

## Add the field to your form {#add-the-field}

1. In the WordPress sidebar, click **Forms**, then click your support form.
2. Under **Add Fields**, open **Advanced Fields** and click **TrustedLogin**.
3. Click the new field in the form to open its settings.
4. Enter your namespace in **TrustedLogin Namespace**.
5. Click **Save Form**.

![The Gravity Forms editor with the TrustedLogin field selected. The namespace and vendor name are filled in under General.](/img/connector/gravity-forms/editor.png)

If your form has more than one page, put the field on the last page. Customers lose the access key when they [move to another page of the form](#limits).

### Field settings {#field-settings}

These settings are under **General**:

- **Field Label** is the text above the address box. It starts as "Site URL".
- **Description** is your own text for the customer. Use it to ask them to click **Grant Access** before they send the form.
- **TrustedLogin Namespace** is your namespace. Until you enter it, visitors see "Please provide your TrustedLogin Namespace" in place of the field.
- **Vendor Name** is the name of your company. The message customers see after they grant access still says "Vendor", whatever you enter here.
- **TrustedLogin Team Account ID** is the **Team ID** from the [TrustedLogin Dashboard](/Dashboard/install-connector). Leave it blank if the Connector Plugin has one team. If it has more than one, enter the ID of the team that supports this form.

Under **Appearance**, you can change the **Placeholder** and add a **Custom CSS Class**.

## What your customer does {#what-your-customer-does}

1. They type the full address of their site, including `https://`, and click **Grant Access**.
2. A window opens on their own site. They log in if they need to, then approve the request.

   ![The window on the customer's site, which says Acme Support would like support access to this site, with a Grant Acme Support Access button.](/img/connector/gravity-forms/popup.png)

3. The window closes, and the form shows that you have access.

   ![The field after access is granted, with a Revoke Access button and the site access key.](/img/connector/gravity-forms/granted.png)

4. They finish the form and send it.

The customer needs an account that can add users to their site, such as an administrator account.

If the customer changes their mind before they send the form, they can click **Revoke Access**. The form then sends only the address of their site.

## Log in to the customer's site {#log-in}

1. In the WordPress sidebar, click **Forms**, then click **Entries**, and open the entry.
2. Click **Log in with TrustedLogin**. The customer's site opens in a new tab.

![A form entry with the customer's site address, the access key, and a Log in with TrustedLogin button.](/img/connector/gravity-forms/entry.png)

If the Connector Plugin has more than one team and **TrustedLogin Team Account ID** is blank, the **Access Key Log-In** page opens first. The key is already filled in. Choose the team, then click **Log In**.

Anyone who logs in this way needs a role that can [log in to customer sites](./permissions.md#log-in-to-customer-sites).

## Email the access key {#email}

The `{all_fields}` merge tag includes the address of the site, the access key, and a login link. When a notification to your team uses it, your team can log in from the email.

The access key doesn't work on its own. To use it, a person needs to be logged in to the WordPress site with your Connector Plugin, with a role that can log in to customer sites.

In emails to the customer, list the fields you want to include and leave out `{all_fields}`, so the key isn't sent back to them.

## Plan for these limits {#limits}

- **The field can't be required.** A customer can type an address, skip **Grant Access**, and send the form. The field is then blank in the entry.
- **The field is cleared when the form has an error.** If the form comes back because of a problem in another field, the customer needs to type the address and click **Grant Access** again. Their site still has the access they gave you, so they don't need to approve it twice.
- **The field is cleared when the customer moves to another page of the form.** Put the field on the last page.
- **The field doesn't have conditional logic.**

## Fix common problems {#fix-common-problems}

**"Your browser blocked the popup. Click the link below to grant access in a new tab."**

The customer can click **Open grant-access page in a new tab** and approve the request there. The form gets the key, and the customer can close the new tab.

**"The grant window was closed before completing. Please try again."**

The customer can click **Grant Access** again. They can also open the Grant Support Access page in their own WordPress dashboard, copy the access key, and paste it under **Or enter the access key manually**.

**"Please enter a valid URL (for example, `https://example.com`)."**

Connector Plugin 2.0.4 and earlier only accept the full address, so the customer needs to type `https://` too.

**The login screen comes back after the customer logs in**

Their account can't add users to the site. They need to log in with an administrator account.

**The customer's dashboard opens, with no request to approve**

The namespace in the form doesn't match the plugin or theme on the customer's site, or the plugin or theme isn't active. Check that **TrustedLogin Namespace** is the same as `vendor/namespace` in your Client SDK configuration.

**The customer's site is in a subfolder, such as `https://example.com/blog`**

Connector Plugin 2.0.4 and earlier open the login screen at `https://example.com` instead, so the customer can't approve the request there. They can close that window, grant access from the Grant Support Access page in their own WordPress dashboard, and paste the access key under **Or enter the access key manually**.

**"The revoke request is taking longer than expected. If access is still active, please try again."**

The customer's site usually removed the access but couldn't tell your form. This happens when your form is on a domain that isn't in your Client SDK configuration. To fix it, [add the domain to the allowed hosts](/grant-access#revoke-and-the-allowed-hosts).

**"There were no sites found that match that Access Key. Access may have been revoked."**

You see this when you log in from an entry after the access ended. Ask the customer to grant access again.

**You see an error about your permissions or your role**

See [Fix a login error](./permissions.md#fix-a-login-error).

## The stored value, for developers {#stored-value}

The field saves the address of the site and the access key as one value. The field's merge tag and entry exports use the same value:

```text
https://customer.example 🔗 <access key>
```

After a customer revokes access in the form, the value is the address alone. The Grant Access Button uses the same format, so you can read it [the same way](/grant-access#stored-value).
