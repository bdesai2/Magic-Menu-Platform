# Magic Menu Platform — AI Coding Guidelines

## Architecture Overview
**Digital restaurant menu SaaS** ("OrderUp") — React 18 + TypeScript SPA (Vite) with direct **Supabase** backend (no Express server). Multi-tenant: each authenticated user owns one restaurant with categories and menu items. Public landing page renders the first active restaurant's digital menu.

**Data flow:** Browser → Supabase client (anon key) → PostgreSQL with RLS. No server-side proxy.

## How to Run
```bash
npm install
npm run dev          # Vite dev server on port 8080 (NOT default 5173)
npm run build        # Production build
npm run test         # vitest run (single run)
npm run test:watch   # vitest watch mode
npm run lint         # ESLint
```

## Key Directories & Files
- `src/pages/` — Route components: `Index.tsx` (public menu), `Auth.tsx` (login/signup), `Admin.tsx` (dashboard), `NotFound.tsx`
- `src/components/admin/` — CRUD dashboard: `AdminLayout.tsx` (shell), `CategoriesManager.tsx`, `MenuItemsManager.tsx`, `RestaurantSetup.tsx` (first-run onboarding)
- `src/components/menu/` — Public menu: `MenuHeader.tsx`, `CategoryNav.tsx` (sticky pills), `CategorySection.tsx`, `MenuItemCard.tsx`, `MenuFooter.tsx`
- `src/components/ui/` — **shadcn/ui primitives** — don't edit manually; use `npx shadcn-ui add <component>`
- `src/hooks/` — TanStack React Query wrappers: `useRestaurant.ts`, `useCategories.ts`, `useMenuItems.ts`, `usePublicMenu.ts`, `useAuth.tsx`
- `src/integrations/supabase/client.ts` — Supabase client (**credentials hardcoded**, not from `import.meta.env`)
- `src/integrations/supabase/types.ts` — Auto-generated DB types (428 lines)
- `src/types/database.ts` — Hand-written TS interfaces for components
- `src/lib/utils.ts` — `cn()` helper (clsx + tailwind-merge)

## Data Model
Three-table hierarchy with RLS:
```
restaurants (owner_id → auth.users)
  └── categories (restaurant_id)
       └── menu_items (category_id)
```
- DB columns are `snake_case`; component props use `camelCase`
- **Manual mapping** in `usePublicMenu.ts` transforms DB shape → component props — update this when adding fields

## State Management
- **No global store** — all server state via **TanStack React Query** (`useQuery`/`useMutation` in custom hooks)
- Query keys: `["entity", parentId]` (e.g., `["categories", restaurantId]`)
- Mutations invalidate queries via `queryClient.invalidateQueries()`
- Local component state via `useState` only

## Conventions
- **Path alias:** `@/*` → `src/*` (tsconfig + vite)
- **Routing:** React Router v6 — routes: `/`, `/auth`, `/login`, `/admin`
- **UI primitives:** shadcn/ui in `src/components/ui/` — Radix + Tailwind. Config in `components.json`
- **Toasts:** Two systems coexist — prefer `sonner` (`toast()`) for new code (matches hooks pattern)
- **TypeScript:** Very relaxed — `noImplicitAny`, `strictNullChecks`, `noUnusedLocals` all `false`
- **Design system:** HSL CSS custom properties, light/dark mode, Inter + Playfair Display + Space Mono fonts

## Important Gotchas
1. **Dual type systems:** `src/integrations/supabase/types.ts` (auto-generated) AND `src/types/database.ts` (hand-written) — update **both** when changing DB schema
2. **Supabase credentials hardcoded** in `src/integrations/supabase/client.ts` — not read from env vars
3. **No image upload UI** — `MenuItemForm.tsx` only accepts image URL text field; storage bucket exists but upload isn't wired
4. **Single-restaurant assumption** — public page fetches `.limit(1)`, multi-tenant slug routing not implemented
5. **Supabase migrations are cumulative** — migration ordering matters for RLS policies (migration 3 re-adds policy dropped in migration 2)
