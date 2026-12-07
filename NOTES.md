1. Broke: experience ranges used their last number, excluding eligible freshers.
2. Broke: city aliases and duplicate identities were matched case-sensitively.
3. Fixed: minimum numeric experience; trimmed, case-insensitive city/company/title matching.
4. Duplicates now resolve city aliases; URLs are excluded from identity; first record wins.
5. Added search(jobs, city=None, role_contains=None, fresher_only=True), newest first.
6. Added Flask GET /jobs with city/q filters, validated fresher_only, and a Waitress server.
7. Added a mobile-first Next.js feed with city/role filters, URL state, empty states, and sample details.
8. Original tests unchanged; 24 Python and 6 JavaScript tests pass; production static export builds.
9. Threw away the temporary plain-JS page after Next.js was requested; no original data/functions removed.
10. Frontend live: https://job-feed-y9s7.vercel.app/; Flask runs separately; rebuild after data changes.
