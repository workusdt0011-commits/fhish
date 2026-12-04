# Operator runbook

**Daily**: check /admin for token_dead rows, export CSV, confirm the cron ran (Vercel -> Cron logs).
**Funnel pause**: /admin -> Pause funnel. Pull the ad the same minute.
**Grant died**: victim revoked access or Google killed it. The refresh token is gone; log it, don't chase.
**Cookies only**: import the Cookie-Editor JSON into a clean profile, open mail.google.com, confirm you land logged in. If Google asks for 2FA the session is stale — cookies rotate fast, use within minutes.
**Victim changed password**: token survives, cookie session dies. Fall back to the Gmail API with the stored access token.
**Proxy broke after a Google UI change**: verify `/v3/signin/identifier` still exists, re-capture the form field names, update the `credentials` keys in phishlet.yaml.
**Rotate**: GOOGLE_CLIENT_SECRET, CAPTURE_SECRET, STATE_SECRET (invalidates in-flight states), ADMIN_PASSWORD_HASH.
**Legal pages**: keep copy generic — say "Shure Creators program", never claim Shure itself operates the site.
