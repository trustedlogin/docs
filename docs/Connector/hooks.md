# WordPress Hooks

These are the filters and actions in TrustedLogin Connector. **Since** is the first version that has the hook.

## Filters {#filters}

## Logins {#logins}

### Refuse a login to a customer site<br/>`trustedlogin/connector/session/is-interactive` {#session-is-interactive}

Decides whether a team member who is signed in to your site may log in to a customer's site with an access key. Return `false` to refuse, for example when they haven't used a second factor.

The filter runs each time someone logs in with an access key, including from a help desk link. It runs only after the Connector has confirmed that the person is signed in to WordPress in a browser. It can refuse a login, but it can't allow one the Connector already refused, such as a request that uses an Application Password or WP-CLI.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$is_interactive` | `bool` | Whether to continue. Any value other than `true` refuses the login. | `true` | `2.1.0` |
| `$user_id` | `int` | The ID of the signed-in user. | — | `2.1.0` |

This example uses the [Two Factor](https://wordpress.org/plugins/two-factor/) plugin to require a second factor:

```php
add_filter( 'trustedlogin/connector/session/is-interactive', function ( $is_interactive, $user_id ) {
    if ( ! class_exists( 'Two_Factor_Core' ) ) {
        return false;
    }

    return $is_interactive && (bool) Two_Factor_Core::is_current_user_session_two_factor();
}, 10, 2 );
```

A refused login returns a `browser_session_required` error with HTTP status 403 and the message "Sign in to WordPress in your browser to log in to client sites." The message is the same whatever the reason, so tell your team about the extra requirement.

### Limit which teams a user can access<br/>`trustedlogin/connector/permitted_team_account_ids` {#permitted-team-account-ids}

The teams whose Login Activity the current user can see, and that they can link a secret to. The filter can only remove teams from the list. IDs you add are ignored.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$account_ids` | `int[]` | Account IDs of the teams whose support roles include one of the user's roles. Administrators get every team. | The user's teams | `2.0.0` |
| `$user_id` | `int` | The current user's ID. | — | `2.0.0` |

```php
add_filter( 'trustedlogin/connector/permitted_team_account_ids', function ( $account_ids, $user_id ) {
    // User 42 works only with team 1234.
    return 42 === $user_id ? array_intersect( $account_ids, [ 1234 ] ) : $account_ids;
}, 10, 2 );
```

### Limit which sites your team can log in to<br/>`trustedlogin/connector/envelope/allowed-return-hosts` {#allowed-return-hosts}

A list of the only customer sites your team can log in to. Use it if you support a fixed set of sites. The Connector refuses a login to any other site.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$allowed_hosts` | `string[]` | Host names, without `https://` or a path. Each must match exactly, so list `www.example.com` and `example.com` separately. An empty array allows every site. | `[]` | `2.0.0` |

```php
add_filter( 'trustedlogin/connector/envelope/allowed-return-hosts', function () {
    return [ 'example.com', 'www.example.com' ];
} );
```

### Choose the language an agent sees on customer sites<br/>`trustedlogin/connector/login/locale` {#login-locale}

The language sent to a customer's site when a team member logs in with an access key, including from a help desk link. The customer's WordPress admin opens in this language if the site has it. Return an empty string to send no language.

This needs TrustedLogin Client 1.12.0 or later and WordPress 4.7 or later on the customer's site. [Support user language](/Client/configuration#support-user-language) explains what the agent sees when the site doesn't have the language, or when none is sent.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$locale` | `string` | A WordPress locale, such as `en_US` or `de_DE_formal`. A value that isn't written like a WordPress locale sends no language. | The language the user sees in your WordPress admin | `2.2.0` |
| `$user_id` | `int` | The ID of the signed-in user. | — | `2.2.0` |

```php
add_filter( 'trustedlogin/connector/login/locale', function ( $locale, $user_id ) {
    // Open every customer site in English.
    return 'en_US';
}, 10, 2 );
```

### Signature checks {#signature-checks}

Four filters control how the Connector checks that login details came from TrustedLogin. See [Signature Checks](./signature-checks.md#filters) for what they do and when to use them:

- `trustedlogin/connector/envelope/saas-public-key`
- `trustedlogin/connector/envelope/auto-fetch-key`
- `trustedlogin/connector/envelope/freshness-window`
- `trustedlogin/connector/envelope/require-freshness`

## Secrets & infrastructure {#secrets-infrastructure}

### Trusted proxies<br/>`trustedlogin/connector/trusted-proxies` {#trusted-proxies}

Array of proxy `REMOTE_ADDR` values whose `X-Forwarded-For` and `CF-Connecting-IP` headers the plugin will trust when determining the client IP.

**Default:** empty array — no forwarded headers are honored, `REMOTE_ADDR` wins.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$proxies` | `string[]` | Exact-match `REMOTE_ADDR` values of trusted proxies/edges. | `[]` | `2.0.0` |

This filter gates every use of `TrustedLogin\Vendor\Utils::get_ip()`, which feeds:

- Per-IP rate limiting on the Secrets fetch (`GET /wp-json/trustedlogin/v1/secrets/{token}`), passphrase verification (`POST …/verify`), and reveal-nonce generation (`POST …/prepare`).
- The `actor_ip` column on `wp_tl_secret_audit` rows.

**If you run TrustedLogin Connector behind Cloudflare, a reverse proxy, or a load balancer, add your proxy IPs here.** Otherwise rate-limit buckets and audit logs will show the proxy/edge IP instead of the actual client. That's safe (unauthenticated attackers can't spoof out of their bucket by sending an `X-Forwarded-For` header) but can cause shared rate-limit collisions between unrelated recipients sitting behind the same edge.

```php
add_filter( 'trustedlogin/connector/trusted-proxies', function ( $ips ) {
    return array_merge( $ips, [
        '192.0.2.10',  // reverse proxy
        '192.0.2.11',  // reverse proxy (HA pair)
    ] );
} );
```

Entries can be exact IPs or CIDR ranges (`192.0.2.0/24`, `2a06:98c0::/29`). For Cloudflare specifically — and for a full walkthrough of **why** this filter is opt-in, **what breaks without it**, and a copy-paste snippet covering every Cloudflare edge CIDR — see [Running behind a reverse proxy or CDN](./running-behind-a-proxy.md).

### Disable Secrets rate limiting<br/>`trustedlogin/connector/secrets/rate-limit/enabled` {#secrets-rate-limit-enabled}

Boolean gate on per-IP rate limits for the Secrets endpoints. Return `false` to disable.

**Default:** `true`.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$enabled` | `bool` | Whether to apply rate limiting to the current request. | `true` | `2.0.0` |
| `$action` | `string` | The rate-limit bucket: `'fetch'` or `'verify'` for sent secrets; `'req_open'`, `'req_reply'` or `'req_miss'` for request links (since `2.1.0`). | — | `2.0.0` |
| `$ip` | `string` | The requester's IP (after `trusted-proxies` resolution). | — | `2.0.0` |

Only intended for controlled environments (e2e stacks, internal load tests). **Must remain `true` in production** — it's the primary brute-force defense on passphrase-protected secrets.

```php
add_filter( 'trustedlogin/connector/secrets/rate-limit/enabled', '__return_false' );
```

### Email when a customer replies<br/>`trustedlogin/connector/secret-requests/notify-on-reply` {#secret-requests-notify-on-reply}

Whether to email the person who [requested a secret](./secret-requests.md) when the customer replies. The email never contains the reply. Return `false` to stop it.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$send` | `bool` | Whether to send the email. | `true` | `2.1.0` |
| `$row` | `stdClass` | The request, including `id`, `type` (`password`, `login` or `server`), `memo` and `creator_user_id`. The reply in it is encrypted. | — | `2.1.0` |

```php
add_filter( 'trustedlogin/connector/secret-requests/notify-on-reply', '__return_false' );
```

### Email when stored secrets can't be verified<br/>`trustedlogin/connector/secrets/notify-admin-on-hmac-failure` {#secrets-notify-admin-on-hmac-failure}

Whether to email the site admin when a [sent secret](./secrets.md) fails its integrity check and is removed, usually because `AUTH_KEY` changed. The Connector sends at most one of these emails every 6 hours. Return `false` to stop them.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$send` | `bool` | Whether to send the email. | `true` | `2.0.0` |
| `$reason_code` | `string` | Always `secrets_hmac_failed`. | — | `2.0.0` |

```php
add_filter( 'trustedlogin/connector/secrets/notify-admin-on-hmac-failure', '__return_false' );
```

### Integrity check on secret pages<br/>`trustedlogin/connector/secret-pages/script-integrity` {#secret-pages-script-integrity}

Whether the pages that open secret links make the browser check the encryption scripts before running them. The check is on when the scripts load from your site's own address.

If your scripts load from a CDN on another address, the check is off, because a browser blocks the scripts when the CDN doesn't send [CORS headers](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS). Turn it on if your CDN sends them.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$use` | `bool` | Whether to add the check. | `true` if the script loads from your site's own address, otherwise `false` | `2.1.0` |
| `$file` | `string` | The script's file name, such as `libsodium.js`. | — | `2.1.0` |

```php
add_filter( 'trustedlogin/connector/secret-pages/script-integrity', '__return_true' );
```

### Override the debug constant<br/>`trustedlogin/connector/debug-constant` {#debug-constant}

Overrides the effective value of the `TRUSTEDLOGIN_DEBUG` constant at runtime. Useful for forcing debug logging on or off in environments where the constant has already been defined and cannot be modified.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$debug` | `bool`, `null` | `true` turns debug logging on and `false` turns it off. `null` uses the **Error Logging** setting. | Value of `TRUSTEDLOGIN_DEBUG`, or `null` | `2.0.0` |

```php
add_filter( 'trustedlogin/connector/debug-constant', '__return_true' );
```

## Encryption keys {#encryption-keys}

### Email when encryption keys can't be used<br/>`trustedlogin/connector/encryption/notify-admin-on-tamper` {#notify-admin-on-tamper}

Whether to email the site admin when the Connector can't use its encryption keys, or when someone clicks **Reset Keys**. The Connector sends at most one email every 6 hours for each reason. Return `false` if you already track this another way. The Connector still writes the problem to its log.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$send` | `bool` | Whether to send the email. | `true` | `2.0.0` |
| `$reason_code` | `string` | Why the email is being sent. See below. | — | `2.0.0` |

- `keys_unwrap_failed`: the keys are locked, usually because [`AUTH_KEY` changed](./secret-requests.md#auth-key).
- `keys_unreadable`, `keys_state_missing` or `keys_state_invalid`: the keys in the database are damaged or incomplete.
- `keys_reset_by_operator`: someone clicked **Reset Keys**.

```php
add_filter( 'trustedlogin/connector/encryption/notify-admin-on-tamper', function ( $send, $reason_code ) {
    // Keep the warnings, but don't email when we reset the keys ourselves.
    return 'keys_reset_by_operator' === $reason_code ? false : $send;
}, 10, 2 );
```

### Change where encryption keys are stored<br/>`trustedlogin/connector/encryption/keys-option` {#encryption-keys-option}

The name of the option that holds the Connector's public encryption keys.

:::warning

Set this before you connect your team. If you change it later, the Connector doesn't find its keys and makes new ones, so customers who already granted access need to grant it again.

:::

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$key_option_name` | `string` | The option name, up to 191 characters. | `trustedlogin_keys` | `1.1.0` |
| `$instance` | `TrustedLogin\Vendor\Encryption` | The object that manages the keys. | — | `1.1.0` |

### Use encryption keys from somewhere else<br/>`trustedlogin/connector/encryption/get-keys` {#encryption-get-keys}

Replaces the encryption keys the Connector uses, for example to load them from a secrets manager. Return an object with the same four properties as `$keys`. The Connector writes a warning to its log each time the keys are replaced.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$keys` | `stdClass`, `WP_Error` | The saved keys as hexadecimal strings: `public_key`, `private_key`, `sign_public_key` and `sign_private_key`. It is a `WP_Error` if they can't be read. | Saved keys | `1.1.0` |
| `$instance` | `TrustedLogin\Vendor\Encryption` | The object that manages the keys. | — | `1.1.0` |

## Admin screens {#admin-screens}

### Show other plugins' notices<br/>`trustedlogin/connector/suppress_admin_notices` {#suppress-admin-notices}

Whether to hide notices from WordPress and other plugins on the TrustedLogin screens. Return `false` to show them.

| Parameter | Type | Description | Default | Since |
| --- | --- | --- | --- | --- |
| `$suppress` | `bool` | Whether to hide the notices. | `true` | `2.0.0` |

```php
add_filter( 'trustedlogin/connector/suppress_admin_notices', '__return_false' );
```

## Help Scout integration {#help-scout-integration}

### Modify returned licenses array<br/>`trustedlogin/connector/customers/licenses` {#modify-returned-licenses-arraybrtrustedloginvendorcustomerslicenses}

| Parameter | Type | Description | Default | Since |
| --- | ---  | --- | --- | -- |
| `$licenses` | `\EDD_SL_License[]`,`false` | License keys associated with the passed emails. | `[]` | `1.1.1` |
| `$customer_emails` | `array` | Email addresses Help Scout associates with the customer. | `[]` | `1.1.1` |

### Widget template overrides {#widget-template-overrides}

You can modify the template output implemented in the support desk (Help Scout or FreeScout) integrations using the following filters.

Replace the `(helpscout|freescout)` placeholder in the filter name with the support desk you are using (`helpscout` or `freescout`). Each filter passes one parameter, the HTML as a `string`. Keep the placeholders, such as `%1$s`: the Connector replaces them with the values listed here.

#### `trustedlogin/connector/helpdesk/(helpscout|freescout)/template/wrapper` {#trustedloginvendorhelpdeskhelpscouttemplatewrapper}
The HTML around the whole list. `%1$s` is the list of items.

#### `trustedlogin/connector/helpdesk/(helpscout|freescout)/template/item` {#trustedloginvendorhelpdeskhelpscouttemplateitem}
The HTML for each site the customer granted access to. `%1$s` is the login URL, `%2$s` is the link text, `%3$s` is the access key for the link's `title`, and `%4$s` is the license status.

#### `trustedlogin/connector/helpdesk/(helpscout|freescout)/template/no-items` {#trustedloginvendorhelpdeskhelpscouttemplateno-items}
The HTML shown when the customer hasn't granted access. `%1$s` is the message.

## Actions {#actions}

### `trustedlogin_connector` {#trustedlogin_connector}

This action is triggered after the plugin is initialized.

| Parameter | Type | Description | Since |
| --- | --- | --- | --- |
| `$plugin` | `TrustedLogin\Vendor\Plugin` | The main plugin object. | `1.1.0` |

### `trustedlogin_connector_settings_saved` {#trustedlogin_connector_settings_saved}

This action is triggered after the settings are saved or reset.

| Parameter | Type | Description | Since |
| --- | --- | --- | --- |
| `$count` | `int` | The number of teams saved. | `1.1.0` |

### `trustedlogin/connector/capabilities/changed` {#capabilities-changed}

This action runs after a [permission](./permissions.md) is granted to a role or removed from it. Use it to record permission changes in an activity log.

| Parameter | Type | Description | Since |
| --- | --- | --- | --- |
| `$role_slug` | `string` | The role that changed, such as `support_agent`. | `2.0.0` |
| `$cap` | `string` | The capability that changed, such as `trustedlogin_access_key_login`. | `2.0.0` |
| `$granted` | `bool` | `true` if the permission was granted, `false` if it was removed. | `2.0.0` |
| `$actor_id` | `int` | The ID of the user who made the change. It is `0` when the plugin made the change during an update. | `2.0.0` |

```php
add_action( 'trustedlogin/connector/capabilities/changed', function ( $role_slug, $cap, $granted, $actor_id ) {
    error_log( sprintf( 'User %d %s %s for %s.', $actor_id, $granted ? 'granted' : 'removed', $cap, $role_slug ) );
}, 10, 4 );
```

## Internal use only {#internal-use-only}

These filters are for TrustedLogin's own development and tests. They can change at any time, and using them can stop your team's logins. They are listed here only so this page is complete.

| Filter | What it does | Since |
| --- | --- | --- |
| `trustedlogin/api-url/saas` | The address of the TrustedLogin service. | `1.0.0` |
| `trustedlogin/connector/auth/use-v2-bearer` | Whether requests to TrustedLogin use the current authentication format. Returning `false` uses an older, weaker one. | `2.0.0` |
| `trustedlogin/connector/login-attempts/resolver-for-team` | Replaces the object that loads the login attempts on the Login Activity page, for tests. | `2.0.0` |
| `trustedlogin/connector/envelope/require-signature` | Has no effect. When a signing key is set, the Connector always refuses login details without a valid signature. | `2.0.0` |

## Old hook names {#old-hook-names}

These names still work, but WordPress logs a deprecation notice when you use one. Replace them with the new names:

| Old name | New name |
| --- | --- |
| `trustedlogin_vendor` | `trustedlogin_connector` |
| `trustedlogin_vendor_settings_saved` | `trustedlogin_connector_settings_saved` |
| `trustedlogin/vendor/customers/licenses` | `trustedlogin/connector/customers/licenses` |
| `trustedlogin/vendor/encryption/get-keys` | `trustedlogin/connector/encryption/get-keys` |
| `trustedlogin/vendor/encryption/keys-option` | `trustedlogin/connector/encryption/keys-option` |
| `trustedlogin/vendor/helpdesk/…` | `trustedlogin/connector/helpdesk/…` |
| `trustedlogin/vendor/permitted_team_account_ids` | `trustedlogin/connector/permitted_team_account_ids` |
