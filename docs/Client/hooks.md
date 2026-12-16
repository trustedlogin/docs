# Hooks

Below are all hooks available in the TrustedLogin Client. These hooks can be used to customize the behavior of the Client.

## Actions {#actions}

### `trustedlogin/{namespace}/auth_screen` {#trustedloginnamespaceauthscreen}

Renders the Grant Access/Revoke Access screen.

Note: TrustedLogin uses the `20` priority to print the auth screen. 

### `trustedlogin/{namespace}/button` {#trustedloginnamespacebutton}

Run this action to print the **Grant Access** button on your own admin page. It prints nothing for users who can't create users.

```php
do_action( 'trustedlogin/{namespace}/button' );
```

### `trustedlogin/{namespace}/users_table` {#trustedloginnamespaceuserstable}

Run this action to print the table of active support users on your own admin page. It prints nothing for users who can't create users.

```php
do_action( 'trustedlogin/{namespace}/users_table' );
```

### `trustedlogin/{namespace}/logging/log` {#trustedloginnamespacelogginglog}

| Parameter  | Type     | Description                                                                                                                                                            |
|------------|----------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `$message` | `string` | Message to log. Pre-processed to convert `WP_Error` and exceptions into strings.                                                                                       |
| `$method`  | `string` | Method that called the hook.                                                                                                                                           |
| `$level`   | `string` | A [PSR-3 log level](https://github.com/php-fig/log/blob/master/Psr/Log/LogLevel.php) ('emergency', 'alert', 'critical', 'error', 'warning', 'notice', 'info', 'debug') |
| `$data`    | `array`  | Additional error data.                                                                                                                                                 |

### `trustedlogin/{namespace}/login/before` {#trustedloginnamespaceloginbefore}

The support user login flow has begun. **This is run before validation.** If you want to a hook that runs only after
successful login, use [`trustedlogin/{namespace}/login/after`](#trustedloginnamespaceloginafter) instead.

| Key                | Type     | Description                         |
|--------------------|----------|-------------------------------------|
| `$user_identifier` | `string` | Unique identifier for support user. 

### `trustedlogin/{namespace}/login/refused` {#trustedloginnamespaceloginrefused}

The identifier fails security checks.

| Key                | Type       | Description                                          |
|--------------------|------------|------------------------------------------------------|
| `$user_identifier` | `string`   | Unique identifier for support user.                  
| `$is_verified`     | `WP_Error` | The error encountered when verifying the identifier. 

Can be triggered with the following error codes:

- `brute_force_detected`: Due to the current request triggering brute force checks, the site has entered lockdown mode.
- `in_lockdown`: The site is currently in lockdown mode for a period of time.

### `trustedlogin/{namespace}/login/error` {#trustedloginnamespaceloginerror}

A support user fails to log in.

| Key                | Type       | Description                                          |
|--------------------|------------|------------------------------------------------------|
| `$user_identifier` | `string`   | Unique identifier for support user.                  
| `$is_verified`     | `WP_Error` | The error encountered when verifying the identifier. 

Can be triggered with the following error codes:

- `user_not_found`: There is no longer an existing support user (perhaps possibly because access has been revoked)
- `access_expired`: Access has expired due to configuration expiration settings

### `trustedlogin/{namespace}/login/after` {#trustedloginnamespaceloginafter}

A support user has logged-in.

| Key                | Type     | Description                         |
|--------------------|----------|-------------------------------------|
| `$user_identifier` | `string` | Unique identifier for support user. |

### `trustedlogin/{namespace}/access/created` {#trustedloginnamespaceaccesscreated}

Access has been granted.

| Key           | Type            | Description                                                                                                                                                                                     |
|---------------|-----------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `$url`        | `string`        | The site URL from where the access was granted, as returned by `get_site_url()`                                                                                                                 |
| `$action`     | `string`        | The type of trigger: `created`, `extended`, or `revoked`                                                                                                                                        |
| `$ref`        | `string`,`null` | A sanitized reference ID, if passed. Otherwise, null.                                                                                                                                           |
| `$debug_data` | `array`         | (Not always set) An array of site data generated by `Client::get_debug_data()`. Similar to `\WP_Debug_Data::debug_data()` output with Markdown formatting improvements applied. Added in 1.4.0. |

### `trustedlogin/{namespace}/access/extended` {#trustedloginnamespaceaccessextended}

Existing access has been extended.

| Key       | Type            | Description                                                                        |
|-----------|-----------------|------------------------------------------------------------------------------------|
| `$url`    | `string`        | The site URL from where the webhook was triggered, as returned by `get_site_url()` |
| `$action` | `string`        | The type of trigger: `created`, `extended`, or `revoked`                           |
| `$ref`    | `string`,`null` | A sanitized reference ID, if passed. Otherwise, null.                              

### `trustedlogin/{namespace}/access/revoked` {#trustedloginnamespaceaccessrevoked}

Access has been revoked.

| Key       | Type     | Description                                                                        |
|-----------|----------|------------------------------------------------------------------------------------|
| `$url`    | `string` | The site URL from where the webhook was triggered, as returned by `get_site_url()` |
| `$action` | `string` | The type of trigger: `created`, `extended`, or `revoked`                           |

### `trustedlogin/{namespace}/logged_in` {#trustedloginnamespacelogged_in}

A support user has logged-in to a site.

| Key       | Type     | Description                                                                        |
|-----------|----------|------------------------------------------------------------------------------------|
| `$url`    | `string` | The site URL from where the webhook was triggered, as returned by `get_site_url()` |
| `$action` | `string` | Set to `logged_in`                                                                 

### `trustedlogin/{namespace}/logging/log_{level}` {#trustedloginnamespaceloggingloglevel}

Per-level variant of [`trustedlogin/{namespace}/logging/log`](#trustedloginnamespacelogginglog). Fires after the base `logging/log` action, using the PSR-3 level as a dynamic suffix (e.g. `logging/log_error`, `logging/log_warning`). Useful if you only want to observe a single level without filtering inside a generic handler.

| Parameter  | Type     | Description                                                                      |
|------------|----------|:---------------------------------------------------------------------------------|
| `$message` | `string` | Message to log. Pre-processed to convert `WP_Error` and exceptions into strings. |
| `$method`  | `string` | Method that called the hook.                                                     |
| `$data`    | `array`  | Additional error data.                                                           |

### `trustedlogin/{namespace}/access/revoke` {#trustedloginnamespaceaccessrevoke}

Fires when the revoke endpoint is hit but **before** the support user is actually deleted. Use this to run cleanup that must precede user removal. If revocation fails, the companion [`trustedlogin/{namespace}/admin/access_revoked`](#trustedloginnamespaceadminaccess_revoked) does NOT fire — so a listener on this hook is the last guaranteed signal that revocation was attempted.

:::note
Distinct from [`trustedlogin/{namespace}/access/revoked`](#trustedloginnamespaceaccessrevoked), which fires once per webhook event after successful revocation.
:::

| Key                | Type     | Description                                                             |
|--------------------|----------|-------------------------------------------------------------------------|
| `$user_identifier` | `string` | Unique ID for the support user, or the literal string `"all"`. |

### `trustedlogin/{namespace}/admin/access_revoked` {#trustedloginnamespaceadminaccess_revoked}

Fires **only** when revocation triggered from the admin revoke link has fully succeeded — the support user no longer exists with the given identifier. Does not fire if user deletion failed.

| Key                | Type     | Description                                                             |
|--------------------|----------|-------------------------------------------------------------------------|
| `$user_identifier` | `string` | Unique ID for the support user, or the literal string `"all"`. |

### `trustedlogin/{namespace}/secret/synced` {#trustedloginnamespacesecretsynced}

Fires after TrustedLogin has accepted the details of a new or extended support access. Use [`trustedlogin/{namespace}/access/created`](#trustedloginnamespaceaccesscreated) or [`trustedlogin/{namespace}/access/extended`](#trustedloginnamespaceaccessextended) if you want to know when access is granted or extended.

The hook passes one array with these keys:

| Key      | Type     | Description                                        |
|----------|----------|----------------------------------------------------|
| `url`    | `string` | The site URL, as returned by `get_site_url()`      |
| `action` | `string` | `create` for new access, or `extend` for extended access |

### `trustedlogin/{namespace}/lockdown/after` {#trustedloginnamespacelockdownafter}

Fires after the site enters lockdown mode due to repeated failed login attempts. Use this hook to notify administrators, trigger additional security measures, or log security events beyond the built-in TrustedLogin reporting.

Lockdown is triggered by the brute-force detection in `SecurityChecks`; this action runs after the lockdown transient has been set and the vendor has been notified (when configured). It passes no arguments — call `SecurityChecks` directly if you need lockdown metadata.

## Filters {#filters}

### `trustedlogin/{namespace}/admin/menu/menu_slug` {#trustedloginnamespaceadminmenuslug}

Override the menu slug used for the Grant Support Access screen.

| Key          | Type     | Default                      | Description                                                                                                                            |
|--------------|----------|------------------------------|----------------------------------------------------------------------------------------------------------------------------------------|
| `$menu_slug` | `string` | `'grant-{namespace}-access'` | Value passed to [`add_menu_page()`](https://developer.wordpress.org/reference/functions/add_menu_page/) as the `$menu_slug` parameter. |

### `trustedlogin/{namespace}/template/auth` {#trustedloginnamespacetemplateauth}

Override the structure of the auth form HTML.

| Key                     | Type     | Default                            | Description                                              |
|-------------------------|----------|------------------------------------|----------------------------------------------------------|
| `$auth_screen_template` | `string` | HTML with placeholders (see below) | The structure for the auth form HTML, with placeholders. |


### `trustedlogin/{namespace}/template/auth/display_reference` {#trustedloginnamespacetemplateauthdisplay_reference}

Toggles whether the reference ID, if set, is shown in the auth form. Since Version 1.3.

| Key                  | Type     | Default | Description                                                                                 |
|----------------------|----------|---------|---------------------------------------------------------------------------------------------|
| `$display_reference` | `bool`   | `true`  | Whether to display the reference ID on the auth screen.                                     |
| `$is_login_screen`   | `bool`   |         | Whether the auth form is being displayed on the login screen. Set by Admin::login_screen(). |
| `$ref`               | `string` |         | The reference ID.                                                                           |

### `trustedlogin/{namespace}/template/auth/terms_of_service/anchor` {#trustedloginnamespacetemplateauthterms_of_serviceanchor}

| Key       | Type     | Default            | Description                                   |
|-----------|----------|--------------------|-----------------------------------------------|
| `$anchor` | `string` | `Terms of Service` | The anchor text of the Terms of Service link. |

### `trustedlogin/{namespace}/template/auth/footer_links` {#trustedloginnamespacetemplateauthfooter_links}

Override the footer links shown below the auth form.

| Key             | Type    | Default                                                                                                                                         | Description                                                              |
|-----------------|---------|-------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `$footer_links` | `array` | `[ 'Learn About TrustedLogin' => 'https://www.trustedlogin.com/about/easy-and-safe/', 'Visit {vendor/title} support' => {vendor/support_url} ]` | Array of links to show in auth footer (Key is anchor text; Value is URL) |

### `trustedlogin/{namespace}/support_role` {#trustedloginnamespacesupport_role}

Change the name (slug) of the role created for the support user. Will be sanitized using `sanitize_title_with_dashes()`.

| Key          | Type                  | Default                                   | Description                                        |
|--------------|-----------------------|-------------------------------------------|----------------------------------------------------|
| `$role_name` | `string`              | `'{namespace}-support'`                   | The name of the role, which is more like the slug. |
| `$config`    | `TrustedLogin\Config` | Current TrustedLogin configuration object |

### `trustedlogin/{namespace}/support_role/display_name` {#trustedloginnamespacesupport_roledisplay_name}

Change the display name of the role created for support users. This will be displayed in the filter menu above the Users
table in the Dashboard, as well as in a list of site roles.

| Key             | Type                  | Default                                   | Description                                                                                                                          |
|-----------------|-----------------------|-------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------|
| `$display_name` | `string`              | `'%s Support'`                            | A string prepared for localization where `%s` is replaced by the `vendor/title` configuration setting (for example, "Acme Support"). |
| `$config`       | `TrustedLogin\Config` | Current TrustedLogin configuration object |

### `trustedlogin/{namespace}/support_user/locale` {#trustedloginnamespacesupport_userlocale}

Change the language a support agent sees in the customer's WordPress admin. Runs each time an agent logs in. Added in 1.12.0.

Return a WordPress locale such as `en_US` or `de_DE_formal`, or an empty string to use the site's language. If the customer's site doesn't have the language you return, WordPress shows English. Any value that isn't written like a WordPress locale uses the site's language.

See [Support user language](/Client/configuration#support-user-language) for how the default is chosen.

| Key                 | Type                  | Default                                                                                              | Description                                                                                                                                       |
|---------------------|-----------------------|------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| `$locale`           | `string`              | The agent's language if the site has it, otherwise the `support_user/locale` setting                 | The language the agent will see. An empty string uses the site's language.                                                                        |
| `$config`           | `TrustedLogin\Config` | Current TrustedLogin configuration object                                                            | The configuration of the Client.                                                                                                                  |
| `$requested_locale` | `string`              | `''` (empty string)                                                                                  | The agent's language, as sent by your site (TrustedLogin Connector 2.2.0 or later). An empty string if none was sent or it isn't a valid locale. |

#### Example: always show agents the site's language

```php
add_filter( 'trustedlogin/pro-block-builder/support_user/locale', '__return_empty_string' );
```

### `trustedlogin/{namespace}/license_key` {#trustedloginnamespacelicense_key}

Modify the license key assigned to the current user. This should ideally be defined using the `auth/license_key`
configuration setting.

| Key            | Type             | Default | Description                               |
|----------------|------------------|---------|-------------------------------------------|
| `$license_key` | `string`, `null` | `null`  | Get the license key for the current user. |

### `trustedlogin/{namespace}/support_url/query_args` {#trustedloginnamespacesupport_urlquery_args}

If TrustedLogin fails to grant access to users, a button appears that will link directly to the `vendor/support_url`
configuration setting.

This filter exists to modify parameters added to that URL.

| Key           | Type    | Default                      | Description |
|---------------|---------|------------------------------|-------------|
| `$query_args` | `array` | See default array keys below |             |

#### $query_args array value {#query_args-array-value}

| Key                  | Type             | Default                                 | Description                                               |
|----------------------|------------------|-----------------------------------------|-----------------------------------------------------------|
| `query_args/message` | `string`         | `Could not create TrustedLogin access.` | What error message should be appended to the support URL. |
| `query_args/ref`     | `string`, `null` | `null`                                  | A sanitized reference ID, if passed. Otherwise, null.     |

### `trustedlogin/{namespace}/login_feedback/allowed_referer_urls` {#trustedloginnamespaceloginfeedbackallowedrefererurls}

The URLs the Client can send a support agent back to after a failed login. Added in 1.10.0.

When a login fails, the Client compares the host of the page the agent came from with the host of each URL. The agent goes to the first URL that matches, with `?tl_attempt=` added (Client 1.12.0 or later). If no URL matches, the agent sees a message on the customer's site instead. See [Login-feedback flow](/Client/login-feedback-flow) for both.

Add a URL if you run the Connector on a site that isn't your `vendor/website` or `vendor/support_url`.

This list also sets which sites are told that a customer [revoked access](/grant-access#revoke-and-the-allowed-hosts).

:::tip
Return an empty array to never send agents back.
:::

| Key             | Type                  | Default                                                                          | Description                                                                          |
|-----------------|-----------------------|----------------------------------------------------------------------------------|--------------------------------------------------------------------------------------|
| `$default_urls` | `string[]`            | `[ 'vendor/website', 'vendor/support_url', home_url() ]` (non-empty values only) | Allowed URLs. Only the host is compared, and the agent is sent to the URL you list. |
| `$config`       | `TrustedLogin\Config` | Current TrustedLogin configuration object                                        | The configuration of the Client.                                                     |

#### Example: allow a support portal on a different domain

```php
add_filter( 'trustedlogin/pro-block-builder/login_feedback/allowed_referer_urls', function( $urls, $config ) {
    $urls[] = 'https://help.problockbuilder.com';
    $urls[] = 'https://status.problockbuilder.com';
    return $urls;
}, 10, 2 );
```

### `trustedlogin/{namespace}/login_screen/redirect_url` {#trustedloginnamespacelogin_screenredirect_url}

Change or turn off the redirect to the Grant Support Access screen on [sites that hide the login page](/Client/troubleshooting#page-not-found). Added in 1.12.0.

Security plugins such as WPS Hide Login and All In One WP Security move the login page, and `wp-login.php` shows "Page not found". When a logged-in administrator comes from your website to grant access on one of these sites, the Client sends them to the site's own login page, where the Grant Support Access screen opens.

The filter runs only when the Client is about to send the administrator there.

| Key    | Type     | Default                                                            | Description                                                                                                                                                                                                                                                                              |
|--------|----------|--------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `$url` | `string` | The site's login page, with the parameters of the Grant Access request | Where to send the administrator. Return an empty string to turn the redirect off. The URL must be on a host that [`wp_validate_redirect()`](https://developer.wordpress.org/reference/functions/wp_validate_redirect/) allows. Any other URL also turns the redirect off. |

#### Example: turn the redirect off

```php
add_filter( 'trustedlogin/pro-block-builder/login_screen/redirect_url', '__return_empty_string' );
```

### `trustedlogin/{namespace}/envelope/meta` {#trustedloginnamespaceenvelopemeta}

Adds custom metadata to be synced via TrustedLogin and stored in the Envelope. **Limited to 1MB.**

:::warning
Metadata is transferred and stored in plain text. **Do not add any unencrypted sensitive data or identifiable information**!
:::

| Key         | Type                  | Default                                   |
|-------------|-----------------------|-------------------------------------------|
| `$metadata` | `array`               | `[]` (empty array)                        |
| `$config`   | `TrustedLogin\Config` | Current TrustedLogin configuration object |

### `trustedlogin/{namespace}/audit/trust_proxy_ip_headers` {#trustedloginnamespaceaudittrustproxyipheaders}

Whether to read the visitor's IP address from the `CF-Connecting-IP` and `X-Forwarded-For` headers when the Client reports a failed support login. Added in 1.10.0.

:::warning
Return `true` only if the site is behind a proxy, such as Cloudflare, that replaces these headers. Otherwise, anyone can send a false IP address.
:::

| Key                    | Type   | Default | Description                                                          |
|------------------------|--------|---------|----------------------------------------------------------------------|
| `$trust_proxy_headers` | `bool` | `false` | Whether to use the proxy headers. If `false`, uses `REMOTE_ADDR`. |

### `trustedlogin/{namespace}/logging/enabled` {#trustedloginnamespaceloggingenabled}

Toggles whether logging is enabled. It can be helpful to have a filter to override logging outside the configuration
array!

| Key           | Type   | Default | Description                                             |
|---------------|--------|---------|---------------------------------------------------------|
| `$is_enabled` | `bool` | `false` | Whether debug logging is enabled in TrustedLogin Client |

### `trustedlogin/{namespace}/webhook/request_args` {#trustedloginnamespacewebhookrequest_args}

Filter the arguments passed to `wp_remote_post()` when the Client sends a webhook. Added in 1.10.0.

Since 1.10.0 the Client JSON-encodes the webhook body and sends `Content-Type: application/json` by default. This avoids false-positive XSS blocks from security plugins (Wordfence, etc.) that flagged the legacy `debug_data=…` form-encoded body. The TrustedLogin Connector's REST endpoint accepts both shapes, so the change is drop-in. Use this filter if your custom webhook receiver requires a different shape or additional headers (e.g. a bearer token).

| Key            | Type     | Default                                                                                                  | Description                                                                                     |
|----------------|----------|----------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| `$args`        | `array`  | `[ 'body' => wp_json_encode($data), 'headers' => [ 'Content-Type' => 'application/json; charset=utf-8' ] ]` | Request arguments passed to `wp_remote_post()`.                                                |
| `$webhook_url` | `string` |                                                                                                          | The webhook URL being posted to.                                                                |
| `$data`        | `array`  |                                                                                                          | The original data array being sent to the webhook.                                              |

#### Example: revert to legacy form encoding for a custom receiver that reads `$_POST` {#webhook-form-filter-example}

```php
add_filter( 'trustedlogin/pro-block-builder/webhook/request_args', function ( $args, $webhook_url, $data ) {
    // Pre-1.10.0 shape: WP form-encodes the array body automatically.
    return array( 'body' => $data );
}, 10, 3 );
```

#### Example: add a bearer token for an authenticated receiver {#webhook-auth-filter-example}

```php
add_filter( 'trustedlogin/pro-block-builder/webhook/request_args', function ( $args, $webhook_url, $data ) {
    $args['headers']['Authorization'] = 'Bearer ' . getenv( 'MY_WEBHOOK_TOKEN' );
    return $args;
}, 10, 3 );
```

### `trustedlogin/{namespace}/vendor/public_key/website` {#trustedloginnamespacevendorpublic_keywebsite}

:::warning
Only use this filter if the `vendor/website` setting is not the same as the website where the TrustedLogin Connector plugin
is running.
:::

If the `vendor/website` setting and the website running the TrustedLogin Connector plugin are not the same, use this
filter.

For example, if the `vendor/website` setting is `https://www.parentcompany.com` but TrustedLogin is running on
the `https://child.parentcompany.com`, you would use this filter to point to `https://child.parentcompany.com`.

| Key                   | Type     | Default                                    | Description                                                     |
|-----------------------|----------|--------------------------------------------|-----------------------------------------------------------------|
| `$public_key_website` | `string` | The `vendor/website` configuration setting | The root URL of the website where the Connector plugin is running. |

### `trustedlogin/{namespace}/vendor/public_key/endpoint` {#trustedloginnamespacevendorpublic_keyendpoint}

:::warning
Only use this filter if the REST API endpoint has changed on the Vendor website.
:::

Override the path to TrustedLogin's WordPress REST API endpoint. If there have been customizations to the REST API
endpoint structure on the Vendor, the path may need to be modified.

For example, if the [`rest_url_prefix` filter is used](https://developer.wordpress.org/reference/hooks/rest_url_prefix/)
to change the REST API URL from `/wp-json/`, you will need to update the endpoint.

| Key                    | Type     | Default                              | Description                                                                                                    |
|------------------------|----------|--------------------------------------|----------------------------------------------------------------------------------------------------------------|
| `$public_key_endpoint` | `string` | `wp-json/trustedlogin/v1/public_key` | The vendor's signature key REST API endpoint, which will be added to the vendor/website configuration setting. |

## 🛑 Advanced Internal Use Only {#-advanced-internal-use-only}

:::warning
These filters should not be used in production code. They are included here as helpful developer reference only, and
they may change.
:::

### 🚫 You really don't need these filters! 🚫 {#-you-really-dont-need-these-filters-}

Using these filters incorrectly may **break everything and make a site insecure**. They are used for advanced use cases
like automated end-to-end testing. They're only included here so our documentation is complete. Only use if you know
what you're doing!

### `trustedlogin/{namespace}/meets_ssl_requirement` {#trustedloginnamespacemeets_ssl_requirement}

Logins will not be synced with TrustedLogin if the site doesn't have proper SSL support. Sometimes, when testing, it's
helpful to have a filter to override this behavior.

| Key       | Type   | Default                              | Description                              |
|-----------|--------|--------------------------------------|------------------------------------------|
| `$return` | `bool` | `is_ssl() && $config['require_ssl']` | Does this site meet the SSL requirement? |

### `trustedlogin/{namespace}/in_local_development` {#trustedloginnamespacein_local_development}

Overrides whether the SDK considers the current site to be a local-development environment. When `true`, lockdown
and brute-force enforcement are bypassed. The default is computed from the `TRUSTEDLOGIN_TESTING_{NAMESPACE}` constant
and `wp_get_environment_type()` (treated as local when it returns `'local'` or `'development'`).

Primary use case: the SDK's own PHPUnit suite, where the WordPress test harness pins `WP_ENVIRONMENT_TYPE=local` and
the brute-force tests need the real check to fire.

| Key         | Type                  | Default                                 | Description                                                                  |
|-------------|-----------------------|-----------------------------------------|------------------------------------------------------------------------------|
| `$is_local` | `bool`                | Computed from env type + testing const  | `true` if the SDK considers this a local/dev environment, `false` otherwise. |
| `$config`   | `TrustedLogin\Config` | Current TrustedLogin configuration      | For namespace-aware extension.                                               |

:::warning
These filters should not be used in production code. They are included here as helpful developer reference only, and
they may change.
:::

### `trustedlogin/{namespace}/api_url` {#trustedloginnamespaceapi_url}

Modifies the endpoint URL for the TrustedLogin service. This allows pointing requests to test servers.

| Key         | Type     | Default                                | Description             |
|-------------|----------|----------------------------------------|-------------------------|
| `$base_url` | `string` | `https://app.trustedlogin.com/api/v1/` | URL of TrustedLogin API |

:::warning
These filters should not be used in production code. They are included here as helpful developer reference only, and
they may change.
:::

### `trustedlogin/{namespace}/vendor_public_key` {#trustedloginnamespacevendor_public_key}

Override the public key functions. Encryption will break if this is changed.

| Key           | Type                  | Default                                   |
|---------------|-----------------------|-------------------------------------------|
| `$remote_key` | `string`              | Varies                                    | The signature key returned by the Connector plugin's REST API endpoint, acessible at https://www.example.com/wp-json/trustedlogin/v1/signature_key |
| `$config`     | `TrustedLogin\Config` | Current TrustedLogin configuration object |

:::warning
These filters should not be used in production code. They are included here as helpful developer reference only, and
they may change.
:::

### `trustedlogin/{namespace}/options/endpoint` {#trustedloginnamespaceoptionsendpoint}

Modify the namespaced setting name for storing part of the auto-login endpoint. **The endpoint value must be treated
carefully.** It is one of the two parts required to log in.

| Key            | Type                  | Default                                   |
|----------------|-----------------------|-------------------------------------------|
| `$option_name` | `string`              | `tl_{namespace}_endpoint`                 | The name for storing the endpoint value in the options table |
| `$config`      | `TrustedLogin\Config` | Current TrustedLogin configuration object |

:::warning
These filters should not be used in production code. They are included here as helpful developer reference only, and
they may change.
:::

### `trustedlogin/{namespace}/options/vendor_public_key` {#trustedloginnamespaceoptionsvendor_public_key}

Modify the site-option name used to cache the vendor's public key. Changing this will cause the cache to miss and the Client to re-fetch the key from the Connector; it will not change the key itself. Provided for disambiguation when a site runs multiple Client instances that must not share the cache.

| Key                         | Type                  | Default                                 | Description                                                                            |
|-----------------------------|-----------------------|-----------------------------------------|----------------------------------------------------------------------------------------|
| `$vendor_public_key_option` | `string`              | `tl_{namespace}_vendor_public_key`      | The name used to store the cached vendor public key in the options table.              |
| `$config`                   | `TrustedLogin\Config` | Current TrustedLogin configuration object | For namespace-aware extension.                                                         |
