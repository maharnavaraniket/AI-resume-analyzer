# ⚡ AI Resume Analyzer

Analyze resumes against job descriptions using Claude AI. Get instant match scores, skill gap analysis, and tailored interview questions.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![Claude](https://img.shields.io/badge/Claude-Sonnet_4-orange)

---

## Features

- **Match Score** — Percentage match between resume and job description
- **Skill Gap Analysis** — Matched vs missing skills, color-coded
- **Interview Questions** — 5 AI-generated questions tagged by category
- **Hiring Recommendation** — Concise recruiter-style summary
- **Secure Backend Proxy** — API key never exposed to the browser

---

## Project Structure

```
ai-resume-analyzer/
├── src/
│   ├── App.jsx          # Main React UI
│   └── main.jsx         # Entry point
├── api/
│   └── analyze.js       # Vercel serverless function (proxy)
├── netlify/
│   └── functions/
│       └── analyze.js   # Netlify function (proxy)
├── public/
├── server.js            # Local dev proxy server
├── vite.config.js
├── vercel.json
├── netlify.toml
├── .env.example
└── package.json
```

---

## Local Development

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/ai-resume-analyzer.git
cd ai-resume-analyzer
npm install
npm install express dotenv   # for local proxy server
```

### 2. Set up environment

```bash
cp .env.example .env
# Edit .env and add your Anthropic API key
```

Get your key at: https://console.anthropic.com

### 3. Run

Open **two terminals**:

```bash
# Terminal 1 — backend proxy
node server.js

# Terminal 2 — frontend
npm run dev
```

Visit `http://localhost:5173`

---

## Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Add environment variable:
   - Key: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...`
4. Click **Deploy** ✅

The `/api/analyze` serverless function handles all Claude API calls securely.

---

## Deploy to Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → Import from GitHub
3. Build settings are auto-detected from `netlify.toml`
4. Add environment variable under **Site settings → Environment variables**:
   - Key: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...`
5. Click **Deploy site** ✅

---

## How It Works

```
Browser (React)
    │
    │  POST /api/analyze  { prompt }
    ▼
Serverless Function (api/analyze.js)
    │
    │  Adds secret API key from env
    │  POST https://api.anthropic.com/v1/messages
    ▼
Claude Sonnet 4
    │
    │  Returns JSON: match%, skills, questions
    ▼
Browser renders results
```

---

## Security

- ✅ API key stored only in server environment variables
- ✅ `.env` is gitignored — never committed
- ✅ All Anthropic calls happen server-side
- ✅ Browser never sees the API key

---

## Tech Stack

- **Frontend**: React 18, Vite 5
- **AI**: Anthropic Claude Sonnet 4
- **Deployment**: Vercel or Netlify (serverless functions)
- **Styling**: Pure CSS-in-JS (no external UI library)
