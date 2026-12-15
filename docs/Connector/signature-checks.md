---
title: Signature Checks
sidebar_position: 8
description: How the TrustedLogin Connector checks that login details really came from TrustedLogin, what to do when a check fails, and how to set the signing key yourself.
---

# Signature checks

When a support agent logs in to a customer site, the Connector asks TrustedLogin for an *envelope*: an encrypted record of which site to open and how to log in. TrustedLogin signs every envelope. The Connector checks the signature and refuses any envelope that was changed on the way or didn't come from TrustedLogin.

The check is automatic, and most sites never need to change anything here. This page is for you if a login shows a signature error, if you got an email about a new signing key, or if you want to manage the key yourself.

Signature checks require version 2.0 or later of the Connector plugin.

## How the check works {#how-it-works}

1. The first time your team logs in to a customer site, the Connector downloads TrustedLogin's public signing key and saves it.
2. The Connector checks every envelope against the saved key. It also checks that the envelope was made within 5 minutes of your server's current time.
3. If a check fails, the Connector downloads the key again. If TrustedLogin has a new key, the Connector saves it, checks the envelope once more, and tells your administrators about the change.

## If you get an email about a new signing key {#new-signing-key}

The Connector sends an email titled "TrustedLogin: SaaS envelope signing key was rotated" to the site's administration email address when it saves a new key. Administrators also see a notice in WordPress.

TrustedLogin rarely changes this key, so check the new one before you dismiss the notice:

1. On your own computer, get the key TrustedLogin publishes. Don't run this on your server, because the point is to check what your server received.

   ```sh
   curl -s https://app.trustedlogin.com/api/v1/envelope-signing-public-key
   ```

2. On your server, use [WP-CLI](https://wp-cli.org/) to get the key the Connector saved:

   ```sh
   wp option get trustedlogin_vendor_saas_envelope_public_key
   ```

3. If the keys match, click **I confirm this rotation was expected** in the notice. If they don't, [email TrustedLogin](mailto:admin@trustedlogin.com) before your team logs in to more sites.

## Fix a signature error {#fix-an-error}

**"Envelope is outside the freshness window. Refusing to process."**

Your server's clock is probably more than 5 minutes off. Ask your web host to sync it, then try again.

**"Envelope is missing a signature. Refusing to process."**<br/>
**"Envelope signature did not verify. Refusing to process."**<br/>
**"Support session could not be verified. Please try again. If the issue persists, contact your administrator."**

Try the login again. If you [set the key yourself](#set-the-key), check that it matches the key TrustedLogin publishes now. If it still fails, [email TrustedLogin](mailto:admin@trustedlogin.com).

## Set the key yourself {#set-the-key}

Save the key with WP-CLI before anyone logs in, and the Connector uses it from the first login:

```sh
wp option update trustedlogin_vendor_saas_envelope_public_key '<the 64-character key>'
```

To keep the key out of the database, use a filter. It is used in place of the saved key:

```php
add_filter( 'trustedlogin/connector/envelope/saas-public-key', function () {
    return getenv( 'TRUSTEDLOGIN_SIGNING_KEY' );
} );
```

To stop the Connector from downloading keys, add this filter too:

```php
add_filter( 'trustedlogin/connector/envelope/auto-fetch-key', '__return_false' );
```

If you turn off downloads, you need to update the key each time TrustedLogin changes it. Logins fail until you do.

:::warning

If downloads are off and the key is missing or isn't 64 hexadecimal characters, the Connector accepts envelopes without checking their signatures.

:::

## Filters {#filters}

- **`trustedlogin/connector/envelope/saas-public-key`** sets the key the Connector checks signatures with, as 64 hexadecimal characters. The default is the saved key.
- **`trustedlogin/connector/envelope/auto-fetch-key`** sets whether the Connector can download the key. The default is `true`.
- **`trustedlogin/connector/envelope/freshness-window`** sets how many seconds an envelope's time can differ from your server's time. The default is `300`.
- **`trustedlogin/connector/envelope/require-freshness`** sets whether to refuse an envelope that doesn't say when it was made. The default is `false`.
