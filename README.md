# Pehla Kadam - fresher job feed

A mobile-first Next.js frontend and a standalone Flask API over 325 fictional job
posts. The three starter bugs are fixed; all original Python function names and
tests are preserved. See [NOTES.md](NOTES.md) for the changes and
[PROMPTS.md](PROMPTS.md) for the AI prompt disclosure.

**Live frontend:** [job-feed-y9s7.vercel.app](https://job-feed-y9s7.vercel.app/)

## Frontend: run locally

Use Node.js 22 or later (verified with Node 24).

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. The page includes city filtering, case-insensitive
role search, quick role filters, result counts, expandable sample listings, and
an empty state with reset. Filters are preserved in the URL, for example
`/?city=Pune&q=analyst`. All companies and posts are explicitly labeled fictional.

The App Router page prepares the fresher feed from `data/jobs.json` at build time.
React filters that feed in the browser. No Flask deployment, environment variables,
database, or API keys are needed for the frontend. The full feed is rendered into
HTML, so listings remain readable without JavaScript; interactive filters need it.

```sh
npm test
npm run build
```

The build produces a static site in `out/`. To inspect that exact production
output locally, run `npm run preview` (requires Python) and open port 3000.
Stop the development server first if it is already using that port.

## Deploy the frontend to Vercel

1. In Vercel, choose **Add New > Project** and import
   [Dilipgandham123/job-feed](https://github.com/Dilipgandham123/job-feed).
2. Use the repository root (`./`) and the **Next.js** framework preset.
3. Keep the default install/build/output settings. `vercel.json` selects Next.js,
   and `next.config.mjs` enables static export. No environment variables are needed.
4. Deploy and check `/`, then `/?city=Pune&q=analyst` (one sample result).

If an earlier Vercel project used the plain static configuration, clear its old
build/output overrides before redeploying. Do not set the output directory to `dist`.
See [Next.js static export documentation](https://nextjs.org/docs/app/guides/static-exports).
The frontend is deployed at [job-feed-y9s7.vercel.app](https://job-feed-y9s7.vercel.app/).
Public HTTP access, all 164 prerendered listings, and current design assets were
verified. After replacing a repository, check that Vercel's connected Git repository
is `Dilipgandham123/job-feed` so future pushes deploy from the current source.

## Backend: run locally

Python 3.10 or later is required; verified with Python 3.13.

```sh
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
python -m pip install -r requirements-dev.txt
pytest -q
python -m jobfeed.api
```

Open <http://localhost:8000/jobs?city=Pune&q=analyst>. The server uses Waitress
and reads the optional `PORT` environment variable (default `8000`).

## API

`GET /jobs` returns a JSON array sorted by `posted_on`, newest first.

| Parameter | Default | Meaning |
| --- | --- | --- |
| `city` | All cities | Exact city match after trimming, ignoring case, and resolving aliases |
| `q` | All roles | Case-insensitive substring of the job title; surrounding whitespace ignored |
| `fresher_only` | `true` | `true` includes jobs accepting 0 or 1 years; `false` includes all experience levels |

Examples:

```text
/jobs
/jobs?city=Pune&q=analyst
/jobs?city=Bangalore
/jobs?city=Pune&fresher_only=false
```

Blank city/search values impose no filter. No matches returns `[]` with status 200.
An invalid `fresher_only` value returns a JSON error with status 400.
`GET /` provides an example URL; writes to `/jobs` return 405.

The same logic is callable without installing Flask:

```python
from jobfeed.feed import load, search

jobs = search(load(), city="Pune", role_contains="analyst", fresher_only=True)
```

## Behavior and limits

- Experience is interpreted from the experience field, not the job title.
- Duplicates share a trimmed, case-insensitive company/title and canonical city.
  URLs (including tracking parameters) are not part of identity. The first input
  record wins, preserving the starter's behavior, before experience filtering.
- City aliases include Bangalore/Bengaluru, Gurgaon/Gurugram, Delhi/New Delhi,
  and Navi Mumbai/Mumbai. Returned cities use canonical spelling.
- Search returns new dictionaries and does not modify the input list or records.
- The supplied JSON is trusted and uses integer years and ISO `YYYY-MM-DD` dates.
  Arbitrary imported data would need schema/date validation.
- The dataset is loaded once when the server starts; restart after changing it.
  There is no database, authentication, or pagination for this small public fixture.
- On the supplied data: 231 unique records, 164 fresher records, and one Pune
  analyst match. All companies and posts are fictional.

## Optional backend deployment

Create a Python web service from this repository on a host such as Render:

- Build command: `pip install -r requirements.txt`
- Start command: `python -m jobfeed.api`
- Health check path: `/`

The server binds to `0.0.0.0` and the host's `PORT`. See the
[Render Flask deployment guide](https://render.com/docs/deploy-flask) and
[Flask production guidance](https://flask.palletsprojects.com/en/stable/deploying/).
The separate Flask API has not been publicly deployed; the live frontend works
without it.

## Validation and implementation limits

- `pytest -q`: 24 passing tests, including all three unchanged starter tests.
- `npm test`: 6 passing tests for normalization, experience ranges, duplicates,
  input preservation, combined filters, no matches, and dataset ordering/counts.
- `npm run build`: production Next.js static export succeeds.
- Desktop and mobile browser checks cover filtering, URL restoration, listing
  disclosure, empty/reset behavior, and narrow-screen overflow.

The small frontend helper in `lib/feed.js` mirrors the Python feed rules for the
supplied ASCII fixture. The Python and JavaScript outputs were compared on all
325 supplied records. General Unicode case-folding and arbitrary imported schemas
are outside this exercise. Rebuild/redeploy after changing the JSON dataset.
The frontend Vercel deployment does not expose the separate Flask `/jobs` API.

## Visual system

The interface uses graphite and white with a noticeboard-yellow accent. Barlow
Condensed is reserved for the display headline; Public Sans handles controls and
listings. Both fonts are bundled locally through `next/font/local`, with their
open-source licenses in `app/fonts/`. See [DESIGN.md](DESIGN.md) for the palette,
type scale, and responsive conventions.
