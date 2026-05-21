# NewsWave

A polished, production-quality demo of a real-time news fetcher built on
**Next.js**, **TypeScript**, **Tailwind CSS**, and the
[NewsData.io](https://newsdata.io/) API.

NewsWave shows how to wrap a third-party news API into a delightful, modern
SaaS-style UI: multi-select filter chips with hard limits, graceful handling
of paid-plan features, auto-refreshing feeds, and a responsive card layout
that never breaks — even when individual articles are missing fields.

![NewsWave preview](./public/preview.svg)

## Features

- **Latest news, live.** Pulls from the NewsData.io `/latest` endpoint and
  auto-refreshes every minute (paused while the tab is hidden, resumed on
  return).
- **Composable filters.** Multi-select chips for **countries**, **categories**,
  **languages**, and **sentiment**, each capped at **5 selections** with
  inline validation messaging and one-click removal.
- **Keyword search.** A `q=` search input layered on top of any filter combo.
- **Premium sentiment UX.** When NewsData.io returns sentiment data, each
  card surfaces a minimal sentiment badge. When the field is missing, the
  card layout is unchanged — no empty placeholders.
- **Paid-plan handling.** Free-plan users can still _select_ a sentiment
  filter; if the API rejects it as paid-only, the request is automatically
  re-tried without sentiment and a polite notice is shown so the rest of the
  user's filters still work.
- **Pagination.** "Load more" button driven by the API's `nextPage` token.
- **Responsive.** Built mobile-first; works equally well on phone, tablet,
  and desktop.
- **SEO-friendly.** Per-page metadata, Open Graph, Twitter cards, favicon,
  and semantic HTML.
- **API key stays on the server.** All NewsData.io calls go through a
  Next.js route handler at `/api/news` — the key never reaches the browser.

## Tech stack

| Layer    | Choice                                                  |
|----------|---------------------------------------------------------|
| Runtime  | Next.js 14 App Router · React 18 · TypeScript 5         |
| Styling  | Tailwind CSS 3 with a custom design palette             |
| Data     | NewsData.io REST API (proxied server-side)              |
| Hosting  | Any Node host (Vercel works out of the box)             |

## Getting started

### 1. Install

```bash
npm install
```

### 2. Configure

```bash
cp .env.example .env.local
# then edit .env.local
```

Set `NEWSDATA_API_KEY` to a key from <https://newsdata.io/register>. The
free tier is enough to explore the app — paid-only features like
`sentiment` filtering will gracefully degrade.

### 3. Run

```bash
npm run dev
```

Open <http://localhost:3000>.

### 4. Build for production

```bash
npm run build
npm run start
```

## Project structure

```
app/
  api/news/route.ts     # server-side proxy to NewsData.io
  layout.tsx            # SEO metadata, fonts, root layout
  page.tsx              # composes Hero + NewsExperience
  globals.css           # Tailwind + design tokens
components/
  FilterBar.tsx         # filter section with chip-style multi-selects
  MultiSelect.tsx       # reusable multi-select with max-N validation
  NewsCard.tsx          # responsive article card + skeleton
  NewsGrid.tsx          # responsive grid wrapper
  NewsExperience.tsx    # stateful client component composing the feed
  SentimentBadge.tsx    # minimal sentiment chip (only rendered if present)
  StatusBar.tsx         # live "auto-refreshing" status
  Header.tsx / Hero.tsx / Footer.tsx
  ErrorBanner.tsx / EmptyState.tsx
  icons.tsx             # tiny stroke icon set
hooks/
  useNewsFeed.ts        # data-fetching, auto-refresh, pagination
lib/
  news-api.ts           # NewsData.io client + paid-feature retry logic
  options.ts            # curated filter option lists
  utils.ts              # date/string/array helpers
types/
  news.ts               # API response types + filter contract
```

## Filter rules

Each filter type (`countries`, `categories`, `languages`, `sentiments`)
enforces a hard maximum of **5 selections** in three places:

1. **UI** — the multi-select disables additional options once the limit
   is reached and surfaces an inline message.
2. **Hook** — selections beyond the limit are clamped before the request.
3. **Server route** — `/api/news` returns `400` if a client sends more
   than 5 values for any filter (defense in depth).

## Sentiment handling

- The sentiment filter is _always_ selectable in the UI. The hint copy
  notes that it's a paid NewsData.io feature.
- The server first attempts the request with the user's sentiment
  selection. If NewsData.io responds with an error mentioning
  `sentiment`, the server retries the same request **without** the
  sentiment param and attaches a `paidFeatureWarnings` entry to the
  response.
- The UI surfaces a small amber notice ("we dropped that filter for this
  request") so the user understands what happened — but the rest of
  their filters still take effect.
- Individual cards only render the sentiment badge when the API actually
  returns a sentiment value for that article. Missing sentiment never
  breaks card layout.

## Deployment

Deploy on [Vercel](https://vercel.com/new) — add `NEWSDATA_API_KEY` as an
environment variable and you're done. Any Node host that supports
Next.js will work.

## License

MIT
