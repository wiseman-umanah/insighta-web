# Insighta Web Portal

React/Vite portal for Insighta Labs+.

## Setup

```bash
npm install
npm run dev
```

Default local URL:

```text
http://localhost:5173
```

## Configuration

Set the backend API URL with:

```text
VITE_API_URL=http://localhost:3000
```

## Pages

- Login
- Dashboard
- Profiles
- Search
- Account

The portal calls the same backend API used by the CLI and includes `X-API-Version: 1` on API requests.

## Checks

```bash
npm ci
npm run build
```

