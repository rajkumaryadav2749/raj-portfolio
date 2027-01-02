# Raj's Personal Portfolio

A decoupled, full-stack personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and a **Node.js + Express.js + TypeScript** REST API backend.

## Project Structure

```text
raj-portfolio/
├── frontend/                  # Next.js 16 + TypeScript + Tailwind CSS v4
│   ├── src/
│   │   ├── app/               # App Router pages, layout, and global styles
│   │   ├── components/        # Reusable UI, layout, and section components
│   │   │   ├── layout/        # Navbar, Footer
│   │   │   ├── sections/      # Hero, About, Skills, Projects, Contact
│   │   │   └── ui/            # FadeIn, SectionHeading, ApiStatusBadge
│   │   ├── hooks/             # Custom React hooks (useApiHealth, useScrolled)
│   │   ├── services/          # API client and endpoint services
│   │   ├── lib/               # Constants and shared utility functions
│   │   ├── types/             # TypeScript interfaces for UI and API responses
│   │   └── data/              # Portfolio content (edit here to customize)
│   ├── .env.example
│   └── package.json
├── backend/                   # Node.js + Express.js 5 + TypeScript REST API
│   ├── src/
│   │   ├── config/            # Environment validation and configuration
│   │   ├── controllers/       # Request handlers
│   │   ├── routes/            # Express route definitions
│   │   ├── middleware/        # Logging, 404, and centralized error handling
│   │   ├── services/          # Business logic layer
│   │   ├── models/            # Shared API response and domain types
│   │   ├── utils/             # ApiError and asyncHandler helpers
│   │   ├── app.ts             # Express app configuration
│   │   └── server.ts          # HTTP server bootstrap & graceful shutdown
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** v20+ (tested with v22)
- **npm** v10+

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rajkumaryadav2749/raj-portfolio.git
cd raj-portfolio
```

### 2. Set up the Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell:

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

The API server runs at `http://localhost:5000` with health check at:

```text
GET http://localhost:5000/api/health
```

### 3. Set up the Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell:

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

The frontend runs at `http://localhost:3000`. The status badge in the hero and footer automatically calls `GET /api/health` on the backend.

## Available Scripts

### Backend (`backend/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server with live reload (`tsx watch`) |
| `npm run typecheck` | Type-check TypeScript without emitting files |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled production server (`node dist/server.js`) |

### Frontend (`frontend/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm start` | Run the production Next.js server |
| `npm run lint` | Run ESLint checks |

## Environment Variables

### `backend/.env`

| Variable | Default | Description |
| --- | --- | --- |
| `NODE_ENV` | `development` | Application environment (`development` / `production`) |
| `PORT` | `5000` | HTTP port for the Express server |
| `API_PREFIX` | `/api` | Base prefix for REST API routes |
| `CORS_ORIGIN` | `http://localhost:3000` | Comma-separated allowed frontend origins |

### `frontend/.env.local`

| Variable | Default | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api` | Public base URL of the backend API |

## Customizing Your Portfolio

Update `frontend/src/data/portfolio.ts` to replace placeholder email, projects, skills, and social links with your own details.
