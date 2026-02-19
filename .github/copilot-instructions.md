# Copilot instructions — reserva-restaurante

**Project vision** (from requirements)
- Build a restaurant reservation web app with multi-step booking flow
- Optimize environment with advanced patterns: scalable components, full `useState`/`useEffect` usage
- Interactive UI with `useReducer`/`useContext` state management, real-time APIs
- Performance: `React.memo`, `useCallback`, `useMemo`; automated tests with Jest & Testing Library; CI/CD monitoring

**Project snapshot**
- Vite + React using `@vitejs/plugin-react-swc` for fast builds
- Bootstrap 5 + React Bootstrap for UI; key libs: `react-router-dom`, `sonner`, `date-fns`, `lucide-react`
- Dev server: `npm run dev` (port 8080); no backend in repo (client-only currently)

**Top-level workflows**
- Start dev: `npm install` → `npm run dev` (Vite serves on port 8080)
- Build: `npm run build` (output: `dist/`)
- Preview: `npm run preview`
- Lint: `npm run lint` (ESLint; run before commits)

**Architecture & conventions**
- Source: `src/`. Import path alias `@` → `src` (defined in `vite.config.js`); always use `import X from "@/path"` over relative paths
- Pages: `src/pages/*.jsx` wired in `src/App.jsx` via `react-router-dom` Routes
  - Current routes: `/` (Index), `/reservar` (Reservar), `/contacto` (Contacto), `*` (404)
- Components: `src/components/{home,layout}/` — reusable UI blocks; layout (Navbar, Footer) shared across pages
- Assets: `src/assets/` imported via alias
- Styling: Bootstrap utility classes + `index.css` / `App.css` for project-specific rules

**Canonical patterns** (observe in codebase)
1. **Multi-step form** (`src/pages/Reservar.jsx`): Document lookup step 1, zone/guests/date/time steps 2-5; `useCallback` for handlers, `useMemo` for computed values; component extraction with `React.memo` for optimization
2. **Reusable step components** (`src/components/steps/`): Each step wrapped with `React.memo` to prevent unnecessary re-renders; accept state + setter as props
3. **Routing**: register new pages in `src/App.jsx` as `<Route path="/page" element={<Page />} />`
4. **Functional components**: no TypeScript; default export per file
5. **Notifications**: use `sonner` (already at top of App); call `toast.error()` or `toast.success()` for UX feedback
6. **Performance optimization**: Navbar/Footer wrapped with `React.memo`; memoized handlers prevent re-renders of child components

**Integration & dependencies**
- **No API/backend folder yet.** Reservation flow currently mocks confirmation via client toast. If adding server:
  - Create `src/lib/api.js` for fetch logic
  - Keep API calls outside UI components (use custom hooks or Context)
  - Example: `src/lib/api.js` → `useReservation()` hook → page component
- **Date handling**: use `date-fns` with locale (es) for user-friendly display

**Copy/paste safe examples**
```jsx
// Import with alias
import Navbar from "@/components/layout/Navbar";
import heroPasta from "@/assets/hero-pasta.jpg";

// Add a route in App.jsx
<Route path="/mypagge" element={<MyPage />} />

// Use sonner for feedback
import { toast } from "sonner";
toast.error("Please select a zone");
toast.success("Reservation confirmed!");

// Use date-fns with locale
import { format } from "date-fns";
import { es } from "date-fns/locale";
format(new Date(date), "PPP", { locale: es })
```

**Code generation guidelines**
- Always use `@` alias; never relative traversals like `../../../`
- Keep filenames & default-export semantics consistent
- Favor Bootstrap classes; do not introduce new CSS frameworks
- Use `sonner` for notifications (maintains UX consistency)
- When building multi-step flows, follow the `Reservar.jsx` pattern (useState per field, validation, toast feedback)

**Testing & CI/CD**
- No test files currently. Do **not** add tests unless explicitly requested.
- Run `npm run lint` to verify code style before commits.
- Future: add Jest + Testing Library when scaling (per vision).

**What's missing**
- No backend/API folder (assume client-only unless asked)
- No test suite (future scope)
- No `.env` or environment configs (not needed yet)
- Skip tests