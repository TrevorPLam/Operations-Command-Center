# Operations Command Center

A modern, full-stack portfolio for an Operations Leader & Chief of Staff. Designed as an "operations command center" (Linear meets a McKinsey case study) with a deep navy palette, blue/teal accent, and mono-style metrics.

## Architecture

This is a **monorepo** using pnpm workspaces with the following structure:

```text
operations-command-center/
├── artifacts/           # Deployable applications
│   ├── portfolio/       # React + Vite frontend portfolio
│   └── api-server/      # Express backend API
├── lib/                 # Shared libraries
│   ├── db/              # Drizzle ORM database schema
│   ├── api-client-react/# Generated React API client
│   ├── api-spec/        # OpenAPI specification
│   └── api-zod/         # Generated Zod schemas
└── scripts/             # Utility scripts
```

### Packages

- **`@workspace/portfolio`** - React 19 + Vite frontend with Tailwind v4, Wouter routing, and TanStack Query
- **`@workspace/api-server`** - Express 5 REST API with Drizzle ORM and PostgreSQL
- **`@workspace/db`** - Database schema and migrations using Drizzle ORM
- **`@workspace/api-client-react`** - Auto-generated React API client from OpenAPI spec
- **`@workspace/api-spec`** - OpenAPI specification for API contracts
- **`@workspace/api-zod`** - Auto-generated Zod validation schemas from OpenAPI

## Prerequisites

- **Node.js**: v18+ (recommended v20 LTS)
- **pnpm**: v9+ (required - enforced by preinstall script)
- **PostgreSQL**: v14+ (for database)
- **Git**: for version control

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Operations-Command-Center
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

   Note: The workspace enforces pnpm usage via preinstall script. npm or yarn will fail.

3. **Set up environment variables**

   ```bash
   cp .env.example .env  # if .env.example exists
   # Edit .env with your configuration
   ```

   Required environment variables:

   - `DATABASE_URL` - PostgreSQL connection string
   - `PORT` - API server port (default: 3001)
   - `VITE_API_BASE_URL` - Frontend API base URL (default: `http://localhost:3001`)

4. **Set up the database**

   ```bash
   pnpm --filter @workspace/db push
   ```

   This applies the database schema to your PostgreSQL instance.

## Development Workflow

### Start the API Server

```bash
pnpm --filter @workspace/api-server dev
```

The API server will start on `http://localhost:3001` (or configured PORT).

### Start the Portfolio Frontend

```bash
pnpm --filter @workspace/portfolio dev
```

The portfolio will start on `http://localhost:5173` (default Vite port).

### Type Checking

Type check the entire workspace:

```bash
pnpm typecheck
```

Type check libraries only:

```bash
pnpm typecheck:libs
```

Type check specific package:

```bash
pnpm --filter @workspace/portfolio typecheck
```

### Building

Build all packages:

```bash
pnpm build
```

Build specific package:

```bash
pnpm --filter @workspace/portfolio build
```

## Tech Stack

### Frontend (@workspace/portfolio)

- **React**: 19.1.0
- **Vite**: 7.3.2
- **TypeScript**: 5.9.2
- **Routing**: Wouter v3
- **State Management**: TanStack Query v5
- **Styling**: Tailwind CSS v4 with @tailwindcss/vite plugin
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: lucide-react
- **Animations**: framer-motion
- **Charts**: recharts
- **Theming**: next-themes (dark mode default)

### Backend (@workspace/api-server)

- **Runtime**: Node.js
- **Framework**: Express 5
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **Logging**: Pino
- **Validation**: Zod

### Database (@workspace/db)

- **ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **Validation**: drizzle-zod
- **Migrations**: drizzle-kit

### Development Tools

- **Package Manager**: pnpm with workspace catalog
- **TypeScript**: 5.9.2 with project references
- **Linting**: Prettier
- **Security**: minimumReleaseAge (1440 min) for supply-chain protection

## Documentation

- **[replit.md](./replit.md)** - Detailed portfolio frontend documentation including structure, routes, design constraints, and notable behaviors
- **[.windsurf/workflows/](./.windsurf/workflows/)** - Development workflows for content management, inspection, testing, and deployment
- **[TODO.md](./TODO.md)** - Project task list and progress tracking

## Project Scripts

### Root Scripts

- `pnpm build` - Type check and build all packages
- `pnpm typecheck` - Type check entire workspace
- `pnpm typecheck:libs` - Type check libraries only

### Portfolio Scripts (@workspace/portfolio)

- `pnpm dev` - Start Vite dev server
- `pnpm build` - Build for production
- `pnpm serve` - Preview production build
- `pnpm typecheck` - Type check portfolio

### API Server Scripts (@workspace/api-server)

- `pnpm dev` - Build and start API server
- `pnpm build` - Build with esbuild
- `pnpm start` - Start built server
- `pnpm typecheck` - Type check API server

### Database Scripts (@workspace/db)

- `pnpm push` - Apply schema to database
- `pnpm push-force` - Force apply schema (destructive)

## Design Constraints

From [replit.md](./replit.md):

- No emojis anywhere
- Mono font on all numeric metrics and uppercase eyebrows
- Dark mode is default; toggle in sidebar
- Persistent left sidebar on desktop; Sheet drawer on mobile
- Heavy use of cards + grids + tables

## Notable Behaviors

From [replit.md](./replit.md):

- ⌘K / Ctrl+K navigates to `/search`
- "Download Resume" links to `/resume.pdf` (placeholder)
- "Export PDF" on case detail triggers `window.print()`
- LinkedIn placeholder: `https://linkedin.com/in/trevor-lam`
- Email: `trevor@trevorlam.co`
- Search builds a client-side index across every data module
- Archive groups cases, learning logs, and projects chronologically by year with type filters

## License

MIT
