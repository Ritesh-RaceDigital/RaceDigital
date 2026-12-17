# GTM setup for racedigital.in (container GTM-PH78DC3X)

The site pushes these events to `window.dataLayer` (see `src/lib/analytics.ts`). Create one
**Custom Event** trigger per row, then a GA4 Event tag for each (event name = same as the trigger).

| Trigger name | Event name (exact) | Parameters available | Mark as GA4 key event? |
|---|---|---|---|
| CE - form_submit | `form_submit` | `form_name`, `interest` | Yes (main conversion) |
| CE - call_click | `call_click` | `link_url`, `link_text` | Yes |
| CE - whatsapp_click | `whatsapp_click` | `link_url`, `link_text` | Yes |
| CE - calendly_click | `calendly_click` | `link_url`, `link_text` | Yes |
| CE - email_click | `email_click` | `link_url`, `link_text` | Optional |
| PV - thank_you | Page View, Page Path equals `/thank-you` | | Backup for `form_submit` (use one as the key event, not both) |

Data Layer Variables to create: `form_name`, `interest`, `link_url`, `link_text`.
Test in GTM **Preview** mode before publishing. The tag loads on first interaction, so open Preview
and click or scroll once before looking for events.

## Consent Mode v2
Defaults are `denied` for analytics_storage, ad_storage, ad_user_data, ad_personalization; the banner
(`src/components/site/cookie-consent.tsx`) sends an `update`. In GTM, turn on **Consent Overview**
and set consent requirements on tags: GA4 needs `analytics_storage`; Google Ads / remarketing tags need
`ad_storage`, `ad_user_data`, `ad_personalization`. Custom HTML tags will NOT run under the strict
CSP (no inline scripts allowed); use built-in tag templates instead.
