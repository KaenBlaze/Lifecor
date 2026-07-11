# Lifecor Consumer Portal

Phase 1 consumer platform: policyholder dashboard, quote flow, and Jessica 24/7 service layer.

## Prerequisites

- **Node.js 18+** (check with `node --version`)
- If missing, install from [https://nodejs.org/](https://nodejs.org/)

## Run locally (Windows)

Open **PowerShell** or **Command Prompt** in this folder (`E:\LIfecor\lifecor`):

```powershell
cd E:\LIfecor\lifecor
npm install
npm start
```

Or double-click **`start.bat`** in File Explorer (installs deps automatically if needed).

Then open: **http://localhost:3000**

Sign in with **any email and password** (demo mode).

## Commands

| Command | What it does |
|---------|----------------|
| `npm install` | Install dependencies (run once, or after pulling changes) |
| `npm start` | Start dev server on port 3000 |
| `npm run dev` | Same as `npm start` |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |

## Troubleshooting

**`npm` is not recognized**  
→ Install Node.js and restart your terminal.

**Port already in use**  
→ Vite will try the next port (3001, 3002…). Check the terminal for the actual URL.

**Blank page or errors after clone**  
→ Run `npm install` again, then `npm start`.

**PowerShell `&&` error**  
→ Use `;` instead: `cd E:\LIfecor\lifecor; npm install; npm start`

## Demo data

- **John Doe**, 35, Texas
- **POL-1001**: $500,000 Term Life, $25.22/mo locked, Active
- Beneficiary: Jane Doe (wife), 100%
- Visa ••4242, Autopay on, next payment Aug 1, 2026

## Pages

| Route | Page |
|-------|------|
| `/login` | Sign in |
| `/` | Home dashboard |
| `/coverage` | My Coverage |
| `/beneficiaries` | Beneficiaries |
| `/payments` | Payments |
| `/add-coverage` | Add Coverage (quote flow) |
| `/jessica` | Talk to Jessica 24/7 |
| `/profile` | Profile / Settings |

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router
- Mock data only (no backend)
