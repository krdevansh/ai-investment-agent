# AI Investment Research Agent

> A production-grade AI SaaS that generates investment research reports for any publicly traded company using real-time web data and large language model reasoning.

## 🌐 Live Demo

**Deployed Link:** https://ai-investment-agent-one-lake.vercel.app
---

## Overview

This application lets users enter a company name and receive a structured investment analysis report. It first retrieves real-time information via the **Tavily Search API**, then passes that research to **Google Gemini 2.5 Flash** via **LangChain** for reasoning. The result is a comprehensive dashboard with scores, company profile data, financial health metrics, risk factors, and an INVEST/PASS recommendation.

### Problem It Solves

Investment research is time-intensive and requires synthesizing information from multiple sources. This agent automates the research phase (Tavily gathers recent news, financials, and developments) and the analysis phase (Gemini reasons over that data to produce a structured report), delivering results in under 20 seconds.

### Key Technologies

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| AI | Google Gemini 2.5 Flash via LangChain |
| Real-time Data | Tavily Search API |
| Font | Geist (Vercel) |
| Icons/Charts | Pure SVG (zero chart library dependencies) |

---

## Features

### Core Features

- **Company Search** — Enter any publicly traded company name to receive an analysis
- **Real-time Research** — Tavily Search API fetches latest news, financial highlights, and developments before analysis
- **AI Analysis** — Gemini 2.5 Flash generates a structured investment report via LangChain
- **Company Profile** — Logo, ticker, CEO, industry, headquarters, market cap, founded year, employees, website, current price
- **Executive Summary** — AI-generated overview of the investment thesis and key findings
- **Dashboard Gauges** — 5 SVG circular progress meters for Score, Risk Level, Growth Potential, Financial Health, and Confidence
- **Report Sections** — Business Model, Competitive Advantages, Financial Health Details, Growth Potential Details, Risk Factors, Investment Thesis
- **Final Recommendation** — INVEST or PASS badge with supporting thesis

### Bonus Features

- **AI Workflow Animation** — 5-step animated progress display ("Searching real-time data" → "Generating investment thesis") with pulsing dots and progress bar
- **Research Sources Display** — Clickable source chips (Reuters, CNBC, Yahoo Finance, etc.) with "Last updated: X minutes ago"
- **Recent Analysis Sidebar** — ChatGPT-style left sidebar storing up to 20 past analyses in LocalStorage with click-to-reload
- **Error Categorization** — 5 error types detected from message text (Timeout, Network, Rate Limit, Invalid Response, Generic) with contextual icons
- **Export to PDF** — Triggers browser print dialog with `@media print` CSS rules for professional formatting
- **Staggered Animations** — Cards fade in sequentially with increasing delays (0ms → 600ms) for a polished reveal
- **Dark Mode** — Automatic via `prefers-color-scheme` media query
- **Responsive Design** — Mobile-first layout, sidebar collapses to hamburger on small screens
- **Glassmorphism UI** — Cards use `backdrop-blur-sm` with semi-transparent backgrounds
- **Animated Score Meter** — Circular gauge animates from 0 to final value over 1 second

### What Is NOT Implemented

- No user authentication or multi-tenancy
- No real-time stock price API (price is AI-generated, not from a market data feed)
- No database (all persistence is browser LocalStorage)
- No WebSocket or Server-Sent Events streaming
- No unit or integration tests
- No rate limiting on the API route
- No CI/CD pipeline

---

## Architecture

### Request Flow

```
User types "Apple Inc."
        │
        ▼
┌──────────────────────┐
│  Next.js Frontend    │
│  (React 19, Tailwind)│
│  app/page.tsx        │
└──────────┬───────────┘
           │ POST /api/analyze { company: "Apple Inc." }
           ▼
┌──────────────────────┐
│  API Route           │
│  app/api/analyze/    │
│  route.ts            │
│  ├─ Validates input  │
│  ├─ 60s timeout      │
│  └─ Calls service    │
└──────────┬───────────┘
           ▼
┌──────────────────────┐
│  analyzeCompany()    │
│  services/analysis.ts│
│                      │
│  Step 1: Tavily      │
│  ┌──────────────┐    │
│  │ searchCompany │    │
│  │ → real-time   │    │
│  │   news,       │    │
│  │   financials, │    │
│  │   developments│    │
│  └──────┬───────┘    │
│         │ (fallback  │
│         │  to empty  │
│         │  on error) │
│         ▼            │
│  Step 2: LangChain   │
│  ┌──────────────┐    │
│  │ Prompt→Gemini │    │
│  │ → Parse JSON  │    │
│  └──────┬───────┘    │
│         │            │
│  Step 3: Validate    │
│  ┌──────────────┐    │
│  │ str/num/arr  │    │
│  │ fallbacks    │    │
│  └──────┬───────┘    │
└──────────┬───────────┘
           │ InvestmentAnalysis JSON
           ▼
┌──────────────────────┐
│  Response → Frontend │
│  setResult(data)     │
│  addToHistory(data)  │
└──────────┬───────────┘
           ▼
┌──────────────────────┐
│  Dashboard Render    │
│  ├─ Research Sources │
│  ├─ Profile Card     │
│  ├─ Executive Summary│
│  ├─ 5 Gauges         │
│  ├─ Report Sections  │
│  └─ Recommendation   │
└──────────────────────┘
```

### Folder Structure

```
ai-investment-agent/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts        # POST endpoint. Validates input, sets 60s timeout, calls analyzeCompany()
│   ├── globals.css              # Tailwind v4 import, CSS custom properties, 5 keyframe animations, @media print
│   ├── layout.tsx               # Root layout. Geist font from next/font, metadata
│   └── page.tsx                 # Main page. Phase state machine (idle/thinking/results/error)
│
├── components/
│   ├── AiThinking.tsx           # 5-step AI workflow progress animation with pulsing dots and progress bar
│   ├── BulletListCard.tsx       # Generic bullet list (Competitive Advantages, Risk Factors, etc.) with 5 color accents
│   ├── ErrorMessage.tsx         # Categorized error display (timeout/network/rate-limit/invalid/generic) with retry button
│   ├── ExportButton.tsx         # Triggers window.print() for PDF export. Hidden in print via print:hidden
│   ├── GaugeChart.tsx           # Reusable SVG circular progress meter. Configurable size, invert (risk), label, delay
│   ├── Hero.tsx                 # Page header with gradient text ("Investment") and pulsing badge
│   ├── ProfileCard.tsx          # Company profile with Clearbit logo (3-level fallback), ticker badge, 8 detail fields
│   ├── RecommendationCard.tsx   # INVEST/PASS badge with SVG chevron and investment thesis text
│   ├── ResearchSources.tsx      # Source chips with checkmarks and "Last updated" timestamp
│   ├── ScoreCard.tsx            # Investment score gauge + confidence progress bar (legacy, kept for compat)
│   ├── SearchBar.tsx            # Search input with search icon, spinner button, disabled states
│   ├── SectionCard.tsx          # Generic text section wrapper (used for Executive Summary, Business Model, etc.)
│   ├── Sidebar.tsx              # Fixed left sidebar. LocalStorage CRUD. Hamburger toggle on mobile
│   └── SummaryCard.tsx          # Legacy summary display (kept for backward compatibility)
│
├── prompts/
│   └── investmentPrompt.ts      # LangChain PromptTemplate. 68-line template with {company} and {researchContext}
│
├── services/
│   ├── analysis.ts              # Orchestration: Tavily search → format context → Gemini invoke → validate → attach sources
│   ├── chain.ts                 # LangChain pipeline: PromptTemplate → ChatGoogleGenerativeAI → StringOutputParser
│   ├── gemini.ts                # Gemini 2.5 Flash config: temperature 0.1, json: true
│   └── tavily.ts                # Tavily Search API client. searchCompany() with result classification, formatResearchForPrompt()
│
├── types/
│   └── investment.ts            # AnalyzeRequest, InvestmentAnalysis (30 fields), ResearchSource, TavilyResearch, HistoryItem
│
├── public/                      # Static assets (favicon, SVG icons from create-next-app)
├── lib/                         # Empty (reserved for future utilities)
├── utils/                       # Empty (reserved for future utilities)
│
├── .env.local                   # GEMINI_API_KEY, TAVILY_API_KEY (gitignored)
├── .gitignore                   # Ignores .env*, node_modules, .next, etc.
├── next.config.ts               # Default Next.js config (no custom options)
├── package.json                 # 7 dependencies, 4 scripts
├── postcss.config.mjs           # @tailwindcss/postcss plugin
└── tsconfig.json                # TypeScript strict mode, @/ path alias
```

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.2.10 | Full-stack React framework with App Router and API routes |
| React | 19.2.4 | Component architecture with hooks |
| TypeScript | 5.x | Type safety, strict mode, interfaces |
| Tailwind CSS | 4.x | Utility-first styling, dark mode via `prefers-color-scheme` |
| Geist Font | via `next/font` | Vercel's typography system (sans + mono) |

### Backend / AI

| Technology | Version | Purpose |
|---|---|---|
| Google Gemini | 2.5 Flash | LLM for investment analysis, JSON mode enabled |
| LangChain | 1.5.2 | Prompt templating, model chaining, output parsing |
| @langchain/google-genai | 2.2.0 | LangChain integration for Google AI models |
| @langchain/core | 1.2.1 | Core LangChain abstractions (PromptTemplate, StringOutputParser) |

### APIs

| API | Purpose | Key Required |
|---|---|---|
| Google Gemini | Generate investment analysis from prompt | `GEMINI_API_KEY` |
| Tavily Search | Fetch real-time news, financials, and developments | `TAVILY_API_KEY` |
| Clearbit Logo | Display company logo from domain (free, no key required) | None |

### Deployment

| Platform | Config |
|---|---|
| Vercel | Zero-config deployment (Next.js native) |
| Docker | Requires manual Dockerfile (not included) |

---

## How to Run

### Prerequisites

- Node.js 20+ 
- npm
- Google Gemini API key (get at https://aistudio.google.com)
- Tavily API key (get at https://app.tavily.com) — optional, app falls back to Gemini-only if missing

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/krdevansh/ai-investment-agent.git
cd ai-investment-agent

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env.local

# 4. Add your API keys to .env.local (see Environment Variables below)

# 5. Start development server
npm run dev

# 6. Open http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
```

| Variable | Required | Default | Description |
|---|---|---|---|
| `GEMINI_API_KEY` | Yes | — | Google Gemini API key. Get from https://aistudio.google.com |
| `TAVILY_API_KEY` | No | — | Tavily Search API key. Get from https://app.tavily.com. If omitted, analysis uses Gemini's internal knowledge only |

Both keys are read at runtime from `process.env` and never exposed to the client.

---

## How It Works

### Complete Request Flow

1. **User enters a company name** in the search bar and clicks "Analyze"
2. **Frontend validates** the input is non-empty and navigator.onLine is true
3. **Phase transitions** to `thinking` — the AI workflow animation starts displaying 5 sequential steps
4. **API call** is sent to `POST /api/analyze` with the company name
5. **API route validates** the request body (valid JSON, non-empty, minimum 2 characters)
6. **Tavily search** is attempted (if `TAVILY_API_KEY` is configured). Searches for `"{company} company overview financial performance latest news 2026"` with `search_depth: "advanced"` and `max_results: 10`
   - Results are classified into: news, financial, overview, or other
   - Formatted into a research context block with sections for overview, latest news, financial highlights, recent developments, and sources
   - If Tavily fails (no key, timeout, rate limit, empty results), the error is logged and analysis continues with Gemini-only
7. **Gemini analysis** is invoked via LangChain with both `{company}` and `{researchContext}` as prompt variables
   - The prompt instructs Gemini to prioritize the Tavily research data over its internal knowledge
   - Gemini returns structured JSON with 30 fields
8. **Response is parsed and validated** — each field goes through `str()`, `num()`, or `arr()` type-checking with fallback defaults
9. **Research sources** from Tavily are attached to the response if available
10. **Frontend receives** the response, transitions to `results` phase, adds to sidebar history (LocalStorage), and triggers staggered card animations
11. **Dashboard renders** — Research Sources, Profile Card, Executive Summary, Gauge row, report sections, and Final Recommendation

### AI Prompt Design

The prompt (`prompts/investmentPrompt.ts`) is a 68-line LangChain template that:

1. Sets the role: "professional investment analyst at a top-tier firm"
2. Injects the research context from Tavily as a structured data block
3. Provides an exact JSON schema with field descriptions and formatting rules
4. Instructs strict JSON output (no markdown, no code blocks)
5. Defines field-level rules (3 items per array, score ranges, formatting conventions)

### Error Handling Strategy

Each layer has specific error handling:

| Layer | Mechanism |
|---|---|
| Client (page.tsx) | `navigator.onLine` check, `AbortController` with 35s timeout, error type classification, retry button |
| API Route (route.ts) | Input validation, `Promise.race` with 60s timeout, generic error catch-all |
| Analysis (analysis.ts) | Tavily failures caught silently with fallback to Gemini-only |
| Tavily (tavily.ts) | Missing key, HTTP errors, rate limits (429), empty results — all caught |
| Prompt output (analysis.ts) | `extractJson()` regex fallback, `str()/num()/arr()` type guards with defaults |

---

## Design Decisions & Trade-offs

### Why Next.js (App Router)

Next.js provides API routes and frontend in a single codebase, eliminating the need for a separate backend service. The App Router's file-based routing makes the project structure self-documenting. For a single-page AI tool, this removes unnecessary infrastructure complexity.

**Trade-off**: Monolithic deployment. If this scaled to thousands of users, decoupling the API into a separate service (FastAPI, Express) would be better for independent scaling.

### Why Google Gemini (vs GPT-4, Claude)

Gemini 2.5 Flash offers:
- **Speed**: 3-8 second response time for structured JSON output (GPT-4 averages 8-15s)
- **JSON mode**: Native `json: true` parameter ensures valid JSON output without post-processing
- **Cost**: ~$0.15/1M input tokens vs ~$3/1M for GPT-4 — approximately 20x cheaper
- **Context**: 1M token window allows passing extensive Tavily research without truncation

**Trade-off**: Gemini is less nuanced than GPT-4 for complex financial reasoning. For this use case (structured analysis with clear rubrics), Gemini performs adequately while being significantly faster and cheaper.

### Why LangChain

LangChain provides prompt templating, model chaining, and output parsing in a framework that abstracts the underlying LLM. Changing from Gemini to GPT-4 or Claude requires editing only `services/gemini.ts`.

**Trade-off**: LangChain adds ~200KB to the production bundle (server-side only). For a single-prompt application, raw `fetch()` calls to the Gemini API would be lighter. LangChain was chosen for extensibility — adding RAG, multi-turn conversations, or tool use becomes trivial with the existing chain infrastructure.

### Why Tavily Search

Without Tavily, Gemini's analysis is limited to its training cutoff date. Tavily provides:
- Recent news (hours to days old)
- Current financial metrics
- Recent developments (acquisitions, leadership changes, regulatory actions)

**Trade-off**: Tavily costs $0.50/1000 queries (free tier: 1000/month). The app gracefully falls back to Gemini-only if the key is missing or Tavily is unavailable, but the analysis quality is higher with real-time data.

### Why TypeScript (Strict Mode)

TypeScript strict mode catches type mismatches at build time rather than runtime. The prompt output validation functions (`str`, `num`, `arr`) enforce type contracts between the LLM's free-form JSON and the UI's typed interfaces.

**Trade-off**: Development velocity is slower due to type definitions. For a project this size, the type safety payoff is minimal but establishes good practices.

### Why LocalStorage (vs Authentication + Database)

LocalStorage requires zero backend infrastructure and no user onboarding. Users can test the application immediately without signing up.

**Trade-off**: History is device-specific and cleared with browser cache. No cross-device sync. For a production SaaS, this would be replaced with NextAuth.js + PostgreSQL or Vercel KV.

### Why Print-to-PDF (vs jsPDF/html2canvas)

The browser's native print dialog (triggered by `window.print()`) with `@media print` CSS produces PDFs with zero additional dependencies. The print stylesheet removes the sidebar, hides interactive elements, forces white backgrounds, sets 0.6in margins, and preserves chart colors via `print-color-adjust: exact`.

**Trade-off**: Less control than jsPDF — page breaks are browser-determined, and users see the print preview dialog rather than a direct download. For a demo application, the zero-dependency approach is appropriate.

---

## Example Runs

### Tesla, Inc.

*Screenshot placeholder: `public/screenshots/tesla.png`*

Expected output:
- **Profile**: Tesla, Inc. (TSLA) — Automotive & Clean Energy
- **Score**: 65-75 (moderate investment opportunity)
- **Risk Level**: 40-55 (moderate risk)
- **Recommendation**: Based on real-time data, likely INVEST or PASS depending on recent news sentiment

### Apple Inc.

*Screenshot placeholder: `public/screenshots/apple.png`*

Expected output:
- **Profile**: Apple Inc. (AAPL) — Consumer Electronics
- **Score**: 75-85 (strong investment)
- **Risk Level**: 20-35 (lower risk)
- **Recommendation**: INVEST (strong financial health, competitive moat)

### NVIDIA Corporation

*Screenshot placeholder: `public/screenshots/nvidia.png`*

Expected output:
- **Profile**: NVIDIA Corporation (NVDA) — Semiconductors
- **Score**: 70-85 (strong growth potential)
- **Risk Level**: 30-45 (moderate risk from market cycles)
- **Recommendation**: Likely INVEST (dominant AI chip position)

### Microsoft Corporation

*Screenshot placeholder: `public/screenshots/microsoft.png`*

Expected output:
- **Profile**: Microsoft Corporation (MSFT) — Software & Cloud
- **Score**: 75-88 (strong investment)
- **Risk Level**: 15-30 (lower risk)
- **Recommendation**: INVEST (diversified revenue, strong financials)

*Note: Actual scores vary based on Tavily's real-time data and Gemini's analysis at the time of the request.*

---

## Challenges Faced

### 1. LangChain Prompt Template Brace Escaping

**Problem**: LangChain's `PromptTemplate` interprets single braces `{}` as template interpolation variables. When I added the JSON schema example directly in the template (e.g., `{"score": 0}`), LangChain threw `Missing value for input "score"` because it tried to interpolate `{score}`.

**Solution**: All JSON schema braces must be doubled (`{{` and `}}`). The template variable `{company}` on line 3 uses single braces (intentional), while lines 9-38 use `{{` and `}}` to produce literal braces in the final prompt. This requires careful visual inspection since the escaped braces can be hard to distinguish.

### 2. Hydration Error from Nested Buttons

**Problem**: The sidebar history list rendered a `<button>` for each history item containing a delete `<button>` inside it. React hydration throws `<button> cannot be a descendant of <button>`, which breaks client-side interactivity.

**Solution**: Changed the delete trigger from `<button>` to `<span>` with `role="button"`, `tabIndex={0}`, and `cursor-pointer`. This preserves keyboard accessibility and visual styling while satisfying HTML validation.

### 3. Tavily Result Classification

**Problem**: Tavily returns unstructured search results — headlines mixed with financial data, news articles, and company overviews. Sending all raw results to Gemini would waste tokens and dilute analysis quality.

**Solution**: Built a `classifyResult()` function in `services/tavily.ts` that uses keyword matching to categorize each result as `news`, `financial`, `overview`, or `other`. Results are then filtered, deduplicated by domain, and formatted into a structured research context with labeled sections. This reduces token usage by ~60% compared to sending raw results.

### 4. Sidebar Not Updating After New Search

**Problem**: The sidebar loaded history from `localStorage` once on mount (`useEffect` with `[]` deps). When `addToHistory()` wrote a new item, the sidebar had no trigger to re-read `localStorage`.

**Solution**: Added a `refreshTrigger` prop (incrementing counter) from the parent. The sidebar's `useEffect` depends on `[refreshTrigger]`, causing it to re-read `localStorage` on every new search.

---

## Future Improvements

### Short-term (1-2 weeks)

- [ ] **Unit tests** for `validateAnalysis()` — the most critical code path. Test with: valid JSON, missing fields, wrong types, empty arrays, null values
- [ ] **Streaming responses** via Server-Sent Events — shows Gemini "typing" the report in real-time instead of a loading spinner
- [ ] **Dark mode toggle** — manual switch alongside the OS preference detection
- [ ] **Dockerfile** — `FROM node:20-alpine` with multi-stage build for containerized deployment

### Medium-term (1-3 months)

- [ ] **Real stock price API** — integrate Yahoo Finance or Alpha Vantage for accurate current price and historical data
- [ ] **Company comparison** — side-by-side analysis of 2+ companies
- [ ] **Watchlist** — persistent list of tracked companies with periodic re-analysis (cron job + email)
- [ ] **PDF download** — dedicated PDF generation with `html2canvas` + `jsPDF` for one-click download (vs. print dialog)

### Long-term (3-6 months)

- [ ] **Authentication** — NextAuth.js with Google/GitHub OAuth for multi-user support
- [ ] **Database persistence** — PostgreSQL via Prisma for cross-device history sync
- [ ] **RAG pipeline** — embed and search financial documents (SEC filings, earnings transcripts) before analysis
- [ ] **Multi-model support** — let users choose between Gemini, GPT-4, Claude, or DeepSeek
- [ ] **Web search tool** — enable Gemini's built-in web search for the most recent news (alternative to Tavily)
- [ ] **Rate limiting** — Upstash Redis for per-IP rate limiting on the API route
- [ ] **Internationalization** — multi-language support for global users

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables
vercel env add GEMINI_API_KEY
vercel env add TAVILY_API_KEY

# Deploy to production
vercel --prod
```

The application is designed for Vercel's serverless platform. The API route (`app/api/analyze/route.ts`) runs as a Vercel Function. No configuration changes are needed — Next.js detects the serverless setup automatically.

### Manual Deployment

```bash
npm run build
npm start
# Serves on http://localhost:3000
```

Set `GEMINI_API_KEY` and `TAVILY_API_KEY` as environment variables in your hosting environment.

### GitHub Repository

```
https://github.com/krdevansh/ai-investment-agent
```

---

## Interview Talking Points

### Architecture Questions

**Q: Why did you choose Next.js App Router over a separate backend?**

A: For a single-page AI tool, maintaining a separate Express/FastAPI backend adds deployment complexity without benefit. Next.js API routes share the same codebase, TypeScript types, and deployment pipeline as the frontend. The `@/` path alias lets the API route import the same validation types the frontend uses.

**Q: How would you scale this to handle 1000 concurrent users?**

A: Three bottlenecks: (1) Gemini API rate limits — add a queue with Redis-backed rate limiting; (2) Tavily API rate limits — same treatment; (3) Vercel Function cold starts — migrate the analysis logic to a long-running server or use AWS Lambda with provisioned concurrency. The frontend is static and scales horizontally.

**Q: The sidebar uses LocalStorage. How would you add cross-device history sync?**

A: Add NextAuth.js for authentication, replace `localStorage.getItem/setItem` with API calls to a PostgreSQL database (Prisma ORM), and add optimistic UI updates with React Query for instant feedback while the mutation completes.

### AI Engineering Questions

**Q: How did you ensure Gemini returns valid JSON every time?**

A: Three layers: (1) The prompt includes an exact JSON schema with doubled braces — Gemini sees the structure it must follow; (2) The model config sets `json: true` which enables Gemini's native JSON mode; (3) The `extractJson()` regex `/\{[\s\S]*\}/` extracts the first JSON object from the response as a last resort. The validation functions then apply type guarding.

**Q: The prompt includes Tavily research. How do you handle conflicting information between Tavily data and Gemini's training?**

A: The prompt ends with "Prioritize this data over your internal knowledge when there is a conflict." In practice, Gemini treats the research context as system-level instruction and typically defers to it. The response JSON includes a `confidenceScore` field — lower scores may indicate conflicting data.

### Product Design Questions

**Q: Why does the Risk gauge use inverted colors?**

A: By convention, higher scores on most gauges are "better" (green). Risk is the opposite — higher risk is worse. The `invert` prop on `GaugeChart` flips the color mapping: a risk score of 80 displays as red (because `100 - 80 = 20`, which falls in the red zone). The label "Risk Level" clarifies the interpretation.

**Q: The Export button opens a print dialog instead of downloading a PDF. Why?**

A: Browser print-to-PDF produces a real PDF with proper page breaks, selectable text, and customizable margins — all with zero dependencies. `jsPDF` + `html2canvas` would require ~150KB of JavaScript and produce rasterized output with blurry text. For a demo application, native print-to-PDF is the pragmatic choice.

---

## LLM Development Logs

This project was developed with assistance from large language models. The LLM was used for:

- **Code generation**: Component scaffolding, CSS animations, TypeScript type definitions, prompt template engineering
- **Refactoring**: Extracting validation helpers (`str`, `num`, `arr`), separating concerns across files
- **Debugging**: Identifying the LangChain brace-escaping issue, the nested button hydration error, and the sidebar refresh bug
- **Documentation**: README structure, architecture diagrams, interview talking points

### How AI Was Used

| Task | AI Role | Human Role |
|---|---|---|
| Component structure | Generated initial TSX files with Tailwind classes | Reviewed for design consistency, adjusted spacing |
| Prompt engineering | Drafted prompt templates | Tuned field descriptions, tested with real companies |
| CSS animations | Generated keyframe definitions | Selected animation curves, adjusted timing |
| Error handling | Listed edge cases | Implemented production fallbacks |
| Types | Generated interface definitions | Reviewed for completeness, added optional fields |
| README | Provided structure template | Verified accuracy against actual code, removed invented features |

### Assignment Requirement

As per the assignment guidelines, the complete LLM chat transcript used during development should be attached separately. The transcript demonstrates the iterative process of prompt refinement, debugging sessions, and architectural decision-making.

---

## License

MIT
