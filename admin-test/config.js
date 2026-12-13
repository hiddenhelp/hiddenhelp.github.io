// Hidden Help — TEST configuration. Deployed as admin-test/config.js by
// `python3 pages_deploy.py --test --push`; the live dashboard uses config.js.
// Points at the HH_Test Supabase project (fake data only). Safe to commit:
// access is controlled by RLS, as on live.

const SUPABASE_URL  = 'https://juwepjsuokcpkxlwzvpq.supabase.co';
const SUPABASE_ANON = 'sb_publishable_alVu1S0iAPXpxif6B65Ngw_mmSp2aNP';

// Nothing here may reach a real person: the compose fallback addresses a
// dummy, and the Apps Script web app (which drafts in admin's real Gmail) is off.
const REFERRAL_EMAIL_RECIPIENT = 'test@example.org';
const DRAFT_EMAIL_WEBAPP_URL = '';

// A red bar on every page, so a test tab is never mistaken for the live one.
document.addEventListener('DOMContentLoaded', () => {
  document.title = 'TEST · ' + document.title;
  const bar = document.createElement('div');
  bar.textContent = 'TEST DASHBOARD — fake data, HH_Test database. Nothing here reaches the live system.';
  bar.style.cssText = 'position:sticky;top:0;z-index:99999;background:#c62828;color:#fff;' +
    'font:600 13px system-ui,sans-serif;text-align:center;padding:6px';
  document.body.prepend(bar);
});
