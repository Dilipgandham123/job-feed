# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users and purpose

The hiring exercise asks for a mobile-first fresher job feed with city filtering
and role search, built from the provided fictional job posts. A visitor should
quickly find relevant roles and understand that these are demonstration listings.

## Stack

The user explicitly chose Next.js. Use its App Router and static export, with
React for interactive filters and ordinary CSS. Vercel hosts the exported site;
the existing Python API is retained separately. No account, server, or external
data service is needed by the UI.

## Capabilities and constraints

Use data/jobs.json; preserve the Python function names and original tests.
Normalize cities, deduplicate, and show jobs accepting zero or one years, newest
first. City and role filters work together. All companies, roles, and URLs in the
fixture are fictional. Do not imply applications are sent or real hiring is open.

## Evidence on hand

325 supplied records; 164 fresher records after existing normalization and
deduplication. No incumbent frontend or brand assets exist. Pehla Kadam is the
fictional company name supplied by the task; using it as the demo name is an
implementation assumption.

## Product principles

- Make search and city filtering immediately available on phones.
- Preserve the supplied data and align frontend results with the Python feed.
- Clearly label fictional content and avoid invented job details.
- Use keyboard-accessible controls and readable text.

## Visual direction

The user requested replacing the initial template-like colors and fonts using
the available UI skills. Retain the functional directory layout; replace the
purple/lavender and cycling pastel badges with graphite, white, and noticeboard
yellow. Use self-hosted Barlow Condensed for the headline and Public Sans for
readable controls and listings.
