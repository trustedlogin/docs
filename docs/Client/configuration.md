---
title: Configuring the TrustedLogin Client SDK
sidebar_label: Client Configuration
sidebar_position: 5
---

# Client Configuration

## Minimal configuration {#minimal-configuration}

When instantiating the TrustedLogin `Client` class, you need to pass a valid `Config` object.

The following is a minimal configuration. It has all the _required_ settings, but not all **recommended** settings!

```php
$config = [
    'auth' => [
        'api_key' => '1234567890',
    ],
    'vendor' => [
        'namespace' => 'pro-block-builder',
        'title' => 'Pro Block Builder',
        'email' => 'support@example.com',
        'website' => 'https://example.com',
        'support_url' => 'https://help.example.com',
    ],
    'role' => 'editor',
];
```

:::note
### When you see `ProBlockBuilder`, this is a placeholder. Make sure to replace with your own namespace! {#when-you-see-problockbuilder-make-sure-to-replace-with-your-own-namespace}
In the examples on this page, we're going to pretend your plugin or theme is named "Pro Block Builder" and your business is named Widgets, Co. These should not be the names you use—make sure to update the sample code below to match your business and plugin/theme name!
:::

## A more complete configuration {#a-more-complete-configuration}

The following is a more complete configuration. It includes all the settings that can be configured.

```php
$config = [
    'auth' => [
        'api_key' => '12345678',
    ],
    'vendor' => [
        'namespace' => 'pro-block-builder',
        'title' => 'Pro Block Builder',
        'email' => 'support@example.com',
        'website' => 'https://example.com',
        'support_url' => 'https://help.example.com',
        'logo_url' => plugins_url( 'path/to/logo/image/logo.svg', EXAMPLE_PBB_PLUGIN_FILE_PATH ),
    ],
    'role' => 'editor',
    'clone_role' => false,
    'support_user' => [
        'locale' => 'en_US', // The language agents see when their own can't be used.
    ],
    'menu' => [
        'slug' => 'example', // This is the `page` attribute of top-level menu item (eg: `admin.php?page=example`).
        'title' => esc_html__( 'Grant Site Access', 'pro-block-builder' ),
    ],
    'webhook' => [
        // Set the destination URL in Team settings in your TrustedLogin dashboard (Client 1.11.0 or later).
        // On Client 1.10.x, also keep `webhook/url` here, or these options do not appear.
        'debug_data' => true,
        'create_ticket' => true,
    ],
];
```

## All configuration options {#all-options}

| Key                     | Type                    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Default                                                                                                                                                  | Required? |
|-------------------------|-------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------|:---------:|
| `auth/api_key`          | `string`                | The TrustedLogin key for the vendor, found in "API Keys" on https://app.trustedlogin.com.                                                                                                                                                                                                                                                                                                                                                                                                                          | `null`                                                                                                                                                   |     ✅     |
| `auth/license_key`      | `string`, `null`        | If enabled, the license key for the current client. This is used as a lookup value when integrating with help desk support widgets. If not defined, a cryptographic hash will be generated to use as the Access Key.                                                                                                                                                                                                                                                                                               | `null`                                                                                                                                                   |           |
| `role`                  | `string`                | The role to clone when creating a new Support User.                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `editor`                                                                                                                                                 |     ✅     |
| `clone_role`            | `bool`                  | If true, create a new role with the same capabilites as the `role` setting. If false, use the defined `role` setting.                                                                                                                                                                                                                                                                                                                                                                                              | `true`                                                                                                                                                   |           |
| `vendor/namespace`      | `string`                | Slug for vendor. Must be unique. Must be shorter than 96 characters. Cannot be a reserved namespace. ([learn more about the vendor namespace setting below](#vendor-namespace))                                                                                                                                                                                                                                                                                                                                    | `null`                                                                                                                                                   |     ✅     |
| `vendor/title`          | `string`                | Name of the vendor company. Used in text such as `Visit the %s website`                                                                                                                                                                                                                                                                                                                                                                                                                                            | `null`                                                                                                                                                   |     ✅     |
| `vendor/email`          | `string`                | Email address for support. Used when creating usernames. Recommended: use `{hash}` dynamic replacement ([see below](#task-specific-email-addresses)).                                                                                                                                                                                                                                                                                                                                                                                 | `null`                                                                                                                                                   |     ✅     |
| `vendor/website`        | `string`                | URL to the vendor website. Must be a valid URL.                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `null`                                                                                                                                                   |     ✅     |
| `vendor/support_url`    | `string`                | URL to the vendor support page. Shown to users in the Grant Access form and also serves as a backup to redirect users if the TrustedLogin server is unreachable. Must be a valid URL.                                                                                                                                                                                                                                                                                                                              | `null`                                                                                                                                                   |     ✅     |
| `vendor/display_name`   | `string`                | Optional. Display name for the support team. See "Display Name vs Title" below.                                                                                                                                                                                                                                                                                                                                                                                                                                    | `null`                                                                                                                                                   |           |
| `vendor/logo_url`       | `string`                | Optional. URL to the vendor logo. Displayed in the Grant Access form. May be inline SVG. Must be local to comply with WordPress.org.                                                                                                                                                                                                                                                                                                                                                                               | `null`                                                                                                                                                   |           |
| `caps/add`              | `array`                 | An array of additional capabilities to be granted to the Support User after their user role is cloned based on the `role` setting.<br/><br/>The key is the capability slug and the value is the reason why it is needed. Example: `[ 'gf_full_access' => 'Support will need to see and edit the forms, entries, and Gravity Forms settings on your site.' ]`                                                                                                                                                       | `[]`                                                                                                                                                     |           |
| `caps/remove`           | `array`                 | An array of capabilities you want to _remove_ from Support User. If you want to remove access to WooCommerce, for example, you could remove the `manage_woocommerce` cap by using this setting: `[ 'manage_woocommerce' => 'We don\'t need to manage your shop!' ]`.                                                                                                                                                                                                                                               | `[]`                                                                                                                                                     |           |
| `decay`                 | `int`                   | How long support access lasts, in seconds. If you omit `decay`, access expires after one week. Set a value from 86400 (one day) to 2592000 (30 days). | `604800`                                                                                                                                                 |           |
| `menu/slug`             | `string`,`null`,`false` | TrustedLogin adds a submenu item to the sidebar in the Dashboard. The `menu/slug` setting is the slug name for the parent menu (or the file name of a standard WordPress admin page). If `null`, the a top-level menu will be added. If `false`, a menu item will not be added. If a string, it will be used as the `$parent_slug` argument passed to the [`add_submenu_page()` function](https://developer.wordpress.org/reference/functions/add_submenu_page/).                                                  | `null`                                                                                                                                                   |           |
| `menu/title`            | `string`                | The title of the submenu in the sidebar menu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `Grant Support Access`                                                                                                                                   |           |
| `menu/icon_url`         | `string`                | The URL to the icon to be used for this menu. The value is passed as `$icon_url` to the [`add_menu_page()` function](https://developer.wordpress.org/reference/functions/add_menu_page/).                                                                                                                                                                                                                                                                                                                          | `''` (empty string)                                                                                                                                      |           |
| `menu/priority`         | `int`                   | The priority of the `admin_menu` action used by TrustedLogin.                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `100`                                                                                                                                                    |           |
| `menu/position`         | `int`, `float`, `null`  | The `$position` argument passed to the [`add_submenu_page()` function](https://developer.wordpress.org/reference/functions/add_submenu_page/) function.                                                                                                                                                                                                                                                                                                                                                            | `null`                                                                                                                                                   |           |
| `logging/enabled`       | `bool`                  | If enabled, logs are stored in `wp-content/uploads/trustedlogin-logs`                                                                                                                                                                                                                                                                                                                                                                                                                                              | `false`                                                                                                                                                  |           |
| `logging/directory`     | `null`,`string`         | Override the directory where logs are stored. See [Logging](#logging) for more information.                                                                                                                                                                                                                                                                                                                                                                                                                        | `null`                                                                                                                                                   |           |
| `logging/threshold`     | `string`                | Define what [PSR log level](https://www.php-fig.org/psr/psr-3/#5-psrlogloglevel) should be logged. To log everything, set the threshold to `debug`.                                                                                                                                                                                                                                                                                                                                                                | `notice`                                                                                                                                                 |           |
| `logging/options`       | `array`                 | Array of [KLogger Additional Options](https://github.com/katzgrau/klogger#additional-options)                                                                                                                                                                                                                                                                                                                                                                                                                      | `['extension' => 'log', 'dateFormat' => 'Y-m-d G:i:s.u', 'filename' => null, 'flushFrequency' => false, 'logFormat' => false, 'appendContext' => true ]` |           |
| `paths/css`             | `string`                | Where to load CSS assets from. By default, the bundled TrustedLogin CSS file will be used. Must be local to comply with WordPress.org.                                                                                                                                                                                                                                                                                                                                                                             | `{plugin_dir_url() to Config.php}/assets/trustedlogin.css`                                                                                               |           |
| `paths/js`              | `string`                | Where to load JS assets from. By default, the bundled TrustedLogin JS file will be used. Must be local to comply with WordPress.org.                                                                                                                                                                                                                                                                                                                                                                               | `{plugin_dir_url() to Config.php}/assets/trustedlogin.js`                                                                                                |           |
| `reassign_posts`        | `bool`                  | When the Support User is revoked, should posts & pages be re-assigned to a site administrator? If `false`, posts and pages created by the user will be deleted. Passed as the second argument to [the `wp_delete_user()` function](https://developer.wordpress.org/reference/functions/wp_delete_user/). <br/><br/>When `reassign_posts` setting is enabled, TrustedLogin will attempt to assign posts created by the user to the best-guess administrator: the user with the longest-active `administrator` role. | `true`                                                                                                                                                   |           |
| `require_ssl`           | `bool`                  | Whether to use TrustedLogin when the site isn't served over HTTPS. TrustedLogin will still work, but the requests may not be secure. If `false`, the TrustedLogin "Grant Access" button will take users to the `vendor/support_url` URL directly.                                                                                                                                                                                                                                                                  | `true`                                                                                                                                                   |           |
| `support_user/locale`   | `string`                | The language support agents see in the customer's WordPress admin when their own language can't be used. A WordPress locale such as `en_US` or `de_DE_formal`. An empty string uses the site's language. See [Support user language](#support-user-language). Added in 1.12.0.                                                                                                                                                                                                                                     | `''` (empty string)                                                                                                                                      |           |
| `terms_of_service/url`  | `null`,`string`         | The URL to the vendor's Terms of Service. If defined, a message "By granting access, you agree to the Terms of Service." will be added below the Grant Access button. Added in 1.6.0.                                                                                                                                                                                                                                                                                                                              | `null`                                                                                                                                                   |           |
| `webhook/url`           | `string`                | **Deprecated since 1.10.0.** Set the [webhook URL](#webhooks) in your TrustedLogin dashboard.                                                                                                                                                                                                                                                                                                                                                                            | `null`                                                                                                                                                   |           |
| `webhook/debug_data`    | `bool`                  | Whether to show the user an opt-in consent checkbox to send debugging data (the Site Health report) to the Webhook. Requires a configured webhook URL. A URL set only in the TrustedLogin dashboard counts from Client 1.11.0; on 1.10.x, keep `webhook/url` in the configuration.                                                                                                                                                                                                                                                                                                                                     | `false`                                                                                                                                                  |           |
| `webhook/create_ticket` | `bool`                  | Whether to show the user a form to send a message to support via the Webhook. Requires a configured webhook URL. A URL set only in the TrustedLogin dashboard counts from Client 1.11.0; on 1.10.x, keep `webhook/url` in the configuration.                                                                                                                                                                                                                                                                                                                                                                           | `false`                                                                                                                                                  |           |


## Logging {#logging}

**We recommend disabling logging.** 

When logging is enabled, TrustedLogin logs to the `wp-content/uploads/trustedlogin-logs/` directory by default.

1. TrustedLogin creates a `trustedlogin-logs` directory inside the `wp-content/uploads/` directory.
2. An empty `index.html` file is placed inside the directory to prevent browsing.
3. The Client creates a [daily log file](#log-file-names) for each namespace.

### Using your own logging library {#using-your-own-logging-library}

If you add an action for `trustedlogin/{namespace}/logging/log`, TrustedLogin will let you handle logging. The `trustedlogin-logs` directory and log files will not be created.

### Default settings: {#default-settings}
```php
'logging' => [
    'enabled' => false,
    'directory' => null,
    'threshold' => 'notice',
    'options' => [],
],
```

### logging/enabled {#loggingenabled}

_Optional._ Default: `false`

Whether to enable logging TrustedLogin activity to a file. Helpful for debugging.

To enable logging in TrustedLogin, the minimum configuration necessary is:

```php
'logging' => [
    'enabled' => true,
],
```

### `logging/directory` {#loggingdirectory}

_Optional._ Default: `null`

If `null`, TrustedLogin will generate its own directory inside the `wp-content/uploads/` directory. The path for logs is
`/wp-content/uploads/trustedlogin-logs/`. Created directories are protected by an `index.html` file to prevent browsing.

### `logging/threshold` {#loggingthreshold}

_Optional._ Default: `notice`

The Client records messages at the selected level and above. Set the threshold to `debug` to record all messages.

The available options include the logging levels defined in
[PSR-3 `Psr\Log\LogLevel`](https://www.php-fig.org/psr/psr-3/#5-psrlogloglevel):

- `emergency`
- `alert`
- `critical`
- `error`
- `warning`
- `notice`
- `info`
- `debug`

Setting `logging/threshold` to `error` will record logs with the level of `error` and above (`error`, `critical`,
`alert`, and `emergency`).

### `logging/options` {#loggingoptions}

_Optional._ Default: `[]`

This setting can be used to pass additional options to the `Logger` class. The TrustedLogin Logger class is based on KLogger. See [the KLogger docs
for more information](https://github.com/katzgrau/KLogger#additional-options).

### Log file names {#log-file-names}

The default filename is `client-debug-{date}-{hash}.log`. The date uses `YYYY-MM-DD` format. The hash distinguishes logs from different integrations on the same site.

## Vendor namespaces {#vendor-namespace}

Namespaces are used to isolate your TrustedLogin configuration from other plugins or themes that may also use TrustedLogin. They must be unique.

Some of the places the namespace is used include:

- The default dashboard URL for the Grant Access page: `/wp-admin/admin.php?page=grant-{namespace}-access`
- The WP Login Grant access URL: `wp-login.php?action=trustedlogin&ns={namespace}`
- The user role created for support access: `{namespace}-support`
- The CSS classes used in the Grant Access form
- Actions and filters (eg: `trustedlogin/{namespace}/access/created`)
- The name of the constant to disable TrustedLogin (eg: `TRUSTEDLOGIN_DISABLE_{NAMESPACE}`)
- As part of a hash for the log file name

### Reserved namespaces {#reserved-namespaces}

The following namespaces are reserved and cannot be used:

- `trustedlogin`
- `trusted-login`
- `client`
- `vendor`
- `admin`
- `administrator`
- `wordpress`
- `support`

## Display Name vs Title {#display-name-vs-title}

If `vendor/title` is set to `GravityView`, the default confirmation screen will say `Grant GravityView access to your site.`

When `vendor/display_name` is also defined, the text will read `GravityView Support`, the default confirmation screen will say `Grant GravityView Support access to your site.`

## Task-specific email addresses {#task-specific-email-addresses}

In order to prevent email address collision, we recommend using "plus addresses" (also called "task-specific email addresses") for your `vendor/email` setting.

Rather than `support@example.com`, use `support+{hash}@example.com`. `{hash}` will be dynamically replaced when used in
the email address.

This is supported by many email providers, including [Gmail](https://support.google.com/a/users/answer/9282734#email-address-variation), [Microsoft](https://docs.microsoft.com/en-us/exchange/recipients-in-exchange-online/plus-addressing-in-exchange-online), [Fastmail](https://www.fastmail.com/help/receive/addressing.html), and [ProtonMail](https://protonmail.com/support/knowledge-base/creating-aliases/).

## Invalid capabilities {#invalid-capabilities}

The Support User will be created based on the role defined in the configuration (see configuration above).

The following capabilities are never allowed when creating users through TrustedLogin, regardless of the role:

- `create_users`
- `delete_users`
- `edit_users`
- `promote_users`
- `delete_site`
- `remove_users`

A goal for TrustedLogin is to instill confidence in the end user that they are not creating security holes when granting
support access to their site.

## Support user language {#support-user-language}

Use the `support_user/locale` setting to choose the language your support agents see in the customer's WordPress admin. Added in 1.12.0.

```php
'support_user' => [
    'locale' => 'en_US',
],
```

Each time an agent logs in, the Client uses the first of these it can:

1. **The agent's own language**, when the customer's site has it. Your site sends this language if it runs TrustedLogin Connector 2.2.0 or later. If the site only has another version of the language, the agent sees that one: an agent who uses German (Austria) sees German (Germany). English is always available.
2. **The `support_user/locale` setting.**
3. **The site's language.**

With an earlier version of the Connector, the setting decides the language for every agent.

![The WordPress dashboard of a bakery whose site is in German. The menu and the message for the support agent are in English.](/img/client/support-user-language/01-english-admin-on-german-site.png)

Use a locale that WordPress knows, such as `en_US`, `fr_FR` or `ja`. Two things to know about the value:

- The Client doesn't check whether the customer's site has the language. If it doesn't, WordPress shows English.
- A value that isn't written like a WordPress locale, such as `en-US`, is ignored. An agent whose own language isn't available then sees the site's language, and the Client writes a warning to its [log](#logging).

Agents who log in to the same customer site share one support user, so each login sets the language again.

If you roll back from Client 1.12.0 to 1.11.0, the support user keeps the last agent's language. The next agent sees that language too. To reset it, revoke access on the customer's site and grant it again.

Everything an agent does in the customer's WordPress admin runs in the agent's language. If a plugin saves text or sends an email while the agent works, that text can be in the agent's language too. To have agents work in the site's language instead, [return an empty string from the filter](/Client/hooks#trustedloginnamespacesupport_userlocale).

The Client doesn't include translations, so its own messages, such as the notice after login, stay in English.

This needs WordPress 4.7 or later on the customer's site. Earlier versions always show the site's language.

To choose the language with code, use the [`trustedlogin/{namespace}/support_user/locale` filter](/Client/hooks#trustedloginnamespacesupport_userlocale).

## Webhooks {#webhooks}

Set the [webhook URL in Team settings](../Dashboard/team-settings.md#webhook-url). The Client sends a `POST` request when access is granted, extended or revoked, and when a support agent logs in.

Since Client 1.10.0, `webhook/url` and its older alias `webhook_url` are deprecated. Both override the dashboard URL. Upgrade to Client 1.11.0 or later, save the URL in the dashboard, then remove the setting from your configuration. Client 1.10.0 can skip the first grant webhook after the setting is removed on a site with no cached dashboard URL.

| Key          | Type            | Description                                                                                                                                                                      |
|--------------|-----------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `url`        | `string`        | The site URL from where the webhook was triggered, as returned by `get_site_url()`                                                                                               |
| `action`     | `string`        | The type of trigger: `created`, `extended`, or `logged_in`, or `revoked`                                                                                                         |
| `ref`        | `string`,`null` | A sanitized reference ID, if passed. Otherwise, null.                                                                                                                            |
| `debug_data` | `string`        | The Site Health report in Markdown formatting. This key is only set for the `trustedlogin/{namespace}/access/created` action, and only if the user opted-in. Added in 1.4.0.     |
| `ticket`     | `array`         | The unmodified message created by the user. This key is only set for the `trustedlogin/{namespace}/access/created` action, and only if the message is not empty. Added in 1.5.0. |

The default actions that trigger webhooks to run are:

- `trustedlogin/{namespace}/access/created`
- `trustedlogin/{namespace}/access/extended`
- `trustedlogin/{namespace}/access/revoked`
- `trustedlogin/{namespace}/logged_in`

See [hook documentation](/Client/hooks).
