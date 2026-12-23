# Security Specification — nearfa | نيرفا

## 1. Data Invariants
- `/siteConfig/main` is the single public configuration document containing release version, release date, release note, Android APK URL, iOS PWA URL, and canonical URL.
- No PII (email addresses, phone numbers, or user credentials) is stored in `/siteConfig/{configId}`.
- Only authenticated Google users with `email_verified == true` and `request.auth.token.email` in `['ak44801991@gmail.com', 'ak4480192@gmail.com', 'ab4141ai@gmail.com']` may create or update `/siteConfig/main`.
- Document deletion is strictly denied (`allow delete: if false`).
- Collection listing (`allow list`) is strictly denied (`allow list: if false`) so only known document IDs (`main`) can be fetched with `get`.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated write to `/siteConfig/main`.
2. Signed-in user with non-allowlisted email (`attacker@gmail.com`) writing to `/siteConfig/main`.
3. Signed-in user with allowlisted email where `email_verified == false` (spoofed unverified email).
4. Allowlisted developer attempting to write to `/siteConfig/other` (`configId != 'main'`).
5. Allowlisted developer injecting a shadow/ghost field (`isAdmin: true`) into `/siteConfig/main`.
6. Allowlisted developer omitting required field `androidApkUrl`.
7. Allowlisted developer setting `androidApkUrl` to `javascript:alert(1)` (fails `^https?://.+$` pattern).
8. Allowlisted developer setting `version` > 32 characters or invalid symbols.
9. Allowlisted developer forging `updatedByUid` to someone else's UID (`updatedByUid != request.auth.uid`).
10. Allowlisted developer forging `updatedAt` to a past timestamp (`updatedAt != request.time`).
11. Allowlisted developer trying to `delete` `/siteConfig/main`.
12. Any user trying to `list` `/siteConfig`.
