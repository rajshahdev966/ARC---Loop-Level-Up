<div align="center">

<img src="./client/public/arc_dark_logo.png" alt="ARC — Loop & Level Up" width="140" />

# ⚡ ARC — V2.0
### *Learn it. Log it. Lock in. The full-stack cyber-scrapbook for your DSA redemption arc.*

[![Version](https://img.shields.io/badge/VERSION-2.0.0-111116?style=for-the-badge&labelColor=CCFF00&color=111116)](https://arc-loop-level-up.vercel.app/)
[![Live App](https://img.shields.io/badge/▶_LAUNCH_ARC-111116?style=for-the-badge&labelColor=FF2A85&color=111116&logo=vercel&logoColor=white)](https://arc-loop-level-up.vercel.app/)
[![Stack](https://img.shields.io/badge/STACK-MERN-111116?style=for-the-badge&labelColor=00E5FF&color=111116)](https://www.mongodb.com/)

![React](https://img.shields.io/badge/React-19-111116?style=flat-square&logo=react&logoColor=00E5FF)
![Vite](https://img.shields.io/badge/Vite-7-111116?style=flat-square&logo=vite&logoColor=CCFF00)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-111116?style=flat-square&logo=tailwindcss&logoColor=00E5FF)
![Redux](https://img.shields.io/badge/Redux_Toolkit-Auth-111116?style=flat-square&logo=redux&logoColor=FF2A85)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-111116?style=flat-square&logo=node.js&logoColor=CCFF00)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-111116?style=flat-square&logo=mongodb&logoColor=CCFF00)

[Live Demo](https://arc-loop-level-up.vercel.app/) · [Learn Studio](https://arc-loop-level-up.vercel.app/main/learn) · [Terms & Conditions](https://arc-loop-level-up.vercel.app/tac) · [Privacy Policy](https://arc-loop-level-up.vercel.app/privacy)

</div>

---

## 🧭 Quick Jump

| Section | What's Inside |
| :--- | :--- |
| [Why ARC V2.0 Exists](#-why-arc-v20-exists) | The jump from V1.0 `localStorage` to a full-stack MERN platform |
| [Core Product Loop](#-the-3-part-arc-loop) | **Learn DSA Simulator** · **Vision Board** · **3D Sticky Wall** |
| [Product Reel & Screenshots](#-product-walkthrough--evidence) | 60s `9:16` motion-graphics walkthrough + live UI captures |
| [System Architecture](#-system-architecture) | MERN layers, data models, and Vercel ↔ Render proxy flow |
| [Dual-Token Authentication](#-authentication-workflow) | `httpOnly` refresh cookies + Redux/in-memory access tokens |
| [API & Schema Reference](#-api--database-reference) | Expandable endpoints & MongoDB schemas |
| [Pricing & Roadmap](#-plans--v21-roadmap) | `Basic (₹0)` vs `Premium (₹49/mo)` + Google OAuth in `V2.1` |
| [Run Locally](#-run-locally) | Server & client environment setup |

---

## 🚀 Why ARC V2.0 Exists

Most DSA platforms treat problem-solving like a binary: **`Accepted`** or **`Wrong Answer`**. They erase the messy brute-force attempts, give you zero visual intuition before you code, and leave you to forget the edge case four days later.

**ARC V1.0** proved the cyber-scrapbook concept in the browser using `localStorage`.
**ARC V2.0** rebuilds the engine into a **production full-stack MERN application**:

- **LocalStorage → MongoDB Atlas:** Persistent, user-scoped Vision Boards, 3D Sticky Walls, and Learn progress synced across devices.
- **New Flagship Feature — `Learn` DSA Simulator:** 86+ interactive, step-by-step algorithm lessons built via reverse-engineering & pipeline tooling (`features/learn`), complete with gzipped motion tracks, zoom/pan stage, complexity readouts, bookmarks, and completion tracking.
- **Dual-Token JWT Security:** `httpOnly` refresh cookies backed by server-side token hashing/caching + short-lived access tokens stored in Redux & in-memory Axios headers with automatic 401 refresh queuing.
- **Polished UX & Loading States:** Added dedicated loading skeletons (`ProblemCardSkeleton`, `StickyNoteSkeleton`, `Suspense` fallbacks), squashed edge-case bugs in the Approach Studio & Sticky Wall, and refined every component for mobile (`320px+`) and desktop.
- **Redesigned Landing Page & Footer:** Synchronized Hero Approach Studio + `ProblemCard` preview, lazy-loaded interactive `Learn` demo, `9:16` autoplay walkthrough reel, unified closing CTA + Footer, and dedicated `/tac` & `/privacy` legal pages.

---

## 🔄 The 3-Part ARC Loop

```
  ┌──────────────────────┐      ┌──────────────────────┐      ┌──────────────────────┐
  │   01. LEARN STUDIO   │ ───▶ │   02. VISION BOARD   │ ───▶ │  03. 3D STICKY WALL  │
  │  Watch it move first │      │  Log every evolution │      │  Pin the red flags   │
  └──────────────────────┘      └──────────────────────┘      └──────────────────────┘
    86+ visual lessons            Villain → Mid → Final         Flip cards for fixes
```

### 1. 🧠 `Learn` — Interactive DSA Simulator
- **86+ Standard-Syllabus Lessons** spanning Foundations, Arrays, Two Pointers, Sliding Window, Stacks/Queues, Linked Lists, Trees, Heaps, Graphs, Dynamic Programming, Backtracking, and Bit Manipulation.
- **Step-by-Step Motion Engine:** Streams compressed `.bin` motion tracks (`DecompressionStream("gzip")`) into SVG scene diagrams with **Back / Next Step**, **Replay**, **Zoom & Pan**, **Step Prediction** prompts, and live variable/complexity readouts.
- **Smart Persistence:** Bookmarks and completed lesson IDs are cached per session and synced to MongoDB in a single `GET /api/learn/progress` request (with automatic one-time migration from legacy `localStorage`).
- **Mobile-First Curriculum Drawer:** Uses a dedicated `CURRICULUM` drawer trigger (`BookOpen` icon) so it never collides with the global navigation hamburger menu.

### 2. 📌 `Vision Board` & `Arc Modal` — Multi-Approach Studio
- **Corkboard Mission Control:** Filter logs in real time by **Status** (`VILLAIN`, `MID`, `FINAL`) and **Topic Tags** (`Graphs`, `DP`, `Two Pointers`, etc.) with `BrutalPagination` and `ProblemCardSkeleton` loading states.
- **Never Overwrite Your Struggle:** Stack multiple approaches (`Approach 01`, `Approach 02`, `Approach 03…`) inside `ArcModal` using `react-hook-form` (`useFieldArray`), each with its own **Monaco Editor** (`@monaco-editor/react`), programming language (`Python`, `C++`, `Java`, `JS`, `TS`, `C`, `Go`, `Rust`), and complexity notes.
- **Washi Tape & Status Stamps:** Tactile neo-brutalist cards with customizable tape colors/text and hard offset shadows.

### 3. 🗒️ `3D Sticky Wall` — Tactile Pattern Recall
- **Hardware-Accelerated 3D Flip Cards:** Front face holds the **Win (`W`)** or **Lesson / Red Flag (`L`)** takeaway; click/tap flips `180deg` (`preserve-3d`) to reveal the syntax-highlighted code fix on the back.
- **Zero-Jank Loading & Filtering:** Filter between `ALL`, `W`, and `L` notes with `StickyNoteSkeleton` placeholders and dark-mode-safe paper contrast.

---

## 🎬 Product Walkthrough & Evidence

<table>
  <tr>
    <td width="290" align="center" valign="middle">
      <video src="./client/public/arc-walkthrough.mp4" autoplay loop muted playsinline controls width="260">
        <a href="./client/public/arc-walkthrough.mp4">Watch product walkthrough</a>
      </video>
    </td>
    <td valign="top">
      <h3>Inside ARC V2.0</h3>
      <p>
        A fast portrait look at how the three workspaces connect into one daily study loop—without switching tabs or losing your train of thought:
      </p>
      <ul>
        <li><strong>🧠 Learn Studio</strong> — Step through animated pointers, stacks, heaps, and graphs before writing code.</li>
        <li><strong>📌 Vision Board</strong> — Pin each problem with washi tape, status stamps (<code>VILLAIN</code> → <code>MID</code> → <code>FINAL</code>), and topic tags.</li>
        <li><strong>🧪 Multi-Approach Modal</strong> — Keep every brute-force, mid-arc, and optimal solution side-by-side in Monaco Editor.</li>
        <li><strong>🗒️ 3D Sticky Wall</strong> — Capture wins (<code>W</code>) and red-flag gotchas (<code>L</code>) on double-sided flipping cards.</li>
      </ul>
      <p>
        <a href="https://arc-loop-level-up.vercel.app/main/learn"><strong>▶ Try Learn Studio</strong></a> &nbsp;·&nbsp;
        <a href="https://arc-loop-level-up.vercel.app/main"><strong>Open Vision Board</strong></a> &nbsp;·&nbsp;
        <a href="https://arc-loop-level-up.vercel.app/main/sticky"><strong>Open Sticky Wall</strong></a>
      </p>
    </td>
  </tr>
</table>

### 📸 Interactive Evidence Gallery *(click any screen to inspect full-size)*

<details open>
  <summary><strong>📌 01 · The Vision Board</strong> — <em>Filterable problem corkboard with washi tape &amp; era stamps</em></summary>
  <br />
  <div align="center">
    <img src="./client/screenshots/vision.png" alt="ARC Vision Board" width="760" />
  </div>
</details>

<details>
  <summary><strong>🧪 02 · Multi-Approach Studio (<code>ArcModal</code>)</strong> — <em>Side-by-side brute-force to optimal approaches in Monaco Editor</em></summary>
  <br />
  <div align="center">
    <img src="./client/screenshots/arc_modal.png" alt="ARC Multi-Approach Studio" width="760" />
  </div>
</details>

<details>
  <summary><strong>🗒️ 03 · 3D Sticky Wall</strong> — <em>Double-sided flipping Win (W) &amp; Lesson (L) pattern cards</em></summary>
  <br />
  <div align="center">
    <img src="./client/screenshots/sticky.png" alt="ARC 3D Sticky Wall" width="760" />
  </div>
</details>

---

## 🏗️ System Architecture

ARC V2.0 separates the **React 19 SPA** (hosted on **Vercel**) from the **Express 5 REST API** (hosted on **Render** + **MongoDB Atlas**). In production, [vercel.json](./client/vercel.json) proxies `/api/*` through the Vercel origin so authentication cookies remain **first-party / same-origin** with zero CORS friction.

```mermaid
flowchart LR
    User["Browser / Mobile Client"] -->|"Static SPA + /api/* Rewrite"| Vercel["Vercel Edge (SPA + Proxy)"]
    Vercel -->|"Client Routes (/main, /learn, /tac, /privacy)"| React["React 19 + Vite 7 + Redux"]
    Vercel -->|"Proxied /api/* Requests"| Express["Render (Express 5 + Node.js)"]
    Express -->|"Auth Guard (JWT)"| Middlewares["requireAuth + Validators"]
    Middlewares -->|"Business Logic"| Controllers["Controllers & DAOs"]
    Controllers -->|"Mongoose 9 Aggregation & Atomic Ops"| Atlas[("MongoDB Atlas")]
```

### Tech Stack Breakdown

| Layer | Technology | Role in V2.0 |
| :--- | :--- | :--- |
| **Frontend** | `React 19` + `Vite 7` | Lazy-loaded routes & interactive `Learn` / `Landing` chunks |
| **Styling** | `Tailwind CSS v4` + Custom Scoped CSS | Cyber-scrapbook tokens (`DESIGN.md`), light/dark themes, 3D flip & SVG motion |
| **State & Data** | `Redux Toolkit` + `React Context` | `authSlice` holds session & `accessToken`; Context isolates `VisionBoard` & `StickyWall` |
| **HTTP Client** | `Axios` (`apiClient.js`) | Attaches Bearer token & queues concurrent `401` retries behind a single `/auth/refresh` |
| **Code & Forms** | `@monaco-editor/react` + `react-hook-form` | Multi-language IDE tabs & dynamic `useFieldArray` approach stacks |
| **Backend** | `Node.js` + `Express 5` | Modular `routes → validators → controllers → dao → models` architecture |
| **Database** | `MongoDB Atlas` + `Mongoose 9` | Aggregation pipelines for pagination + atomic `$addToSet`/`$pull` progress updates |
| **Security** | `jsonwebtoken` + `bcryptjs` + `cookie-parser` | Short-lived access JWTs, hashed `httpOnly` refresh cookies, `tokenCache` |

---

## 🔐 Authentication Workflow

ARC V2.0 uses a **dual-token authentication pattern** designed to keep tokens safe from XSS while avoiding unnecessary re-logins:

1. **Refresh Token (`arc_refresh_token`):** Issued on `/login` or `/register`, hashed before persistence in MongoDB (`user.refreshToken`) and cached in memory (`tokenCache.js`), and sent strictly as an **`httpOnly`, `sameSite: "lax"` cookie**.
2. **Access Token:** Returned in JSON and stored in **Redux (`state.auth.accessToken`)** and synced to `apiClient`'s in-memory header (`setAuthHeaderToken`). Never persisted to `localStorage`.
3. **Automatic 401 Recovery:** If an API call returns `401`, `apiClient.js` pauses parallel requests behind a single `refreshPromise` to `POST /api/auth/refresh`, updates the Redux/in-memory token, and replays the original request seamlessly.
4. **Google OAuth (`V2.1`):** Strategy (`passport-google-oauth20`) and `/api/auth/google` + `/api/auth/google/callback` routes are built and preserved in the codebase (currently commented out in development while finalizing OAuth verification for `V2.1`).

```mermaid
sequenceDiagram
    participant C as React Client (Redux + Axios)
    participant S as Express Server
    participant DB as MongoDB Atlas

    C->>S: POST /api/auth/login (email/handle + password)
    S->>DB: Verify bcrypt hash & store hashed refreshToken
    S-->>C: 200 JSON { user, accessToken } + Set-Cookie: arc_refresh_token (httpOnly)
    Note over C: accessToken stored in Redux & Axios memory

    C->>S: GET /api/learn/progress (Authorization: Bearer accessToken)
    S->>S: requireAuth verifies JWT
    S->>DB: Query user-scoped learn_progress
    S-->>C: 200 { completedLessons, bookmarkedLessons }

    Note over C,S: When accessToken expires (401)
    C->>S: POST /api/auth/refresh (sends httpOnly cookie)
    S->>DB: Validate hashed refreshToken (with tokenCache)
    S-->>C: 200 { accessToken } + rotated cookie
    C->>S: Replay original request transparently
```

---

## 📚 API & Database Reference

<details>
<summary><strong>🔌 Click to expand all Backend REST Endpoints</strong></summary>

#### Health
- `GET /api/health` — Public server health check

#### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register with `handle`, `email`, `archetype`, `password`
- `POST /api/auth/login` — Authenticate with `identifier` (`@handle` or `email`) + `password`
- `POST /api/auth/refresh` — Rotate `arc_refresh_token` cookie & issue new `accessToken`
- `POST /api/auth/logout` — Clear `httpOnly` cookie & invalidate server refresh token
- `GET /api/auth/me` *(Private)* — Return current authenticated user profile
- `PATCH /api/auth/complete-profile` *(Private)* — Set `@handle` & `archetype`
- `GET /api/auth/google` & `/api/auth/google/callback` *(Commented for V2.1)*

#### Vision Board (`/api/arcs` — *All Private*)
- `GET /api/arcs?page=1&limit=9&status=ALL&tag=` — Paginated aggregation pipeline
- `GET /api/arcs/:id` — Fetch single ownership-verified arc
- `POST /api/arcs` — Create new problem arc with multi-approach array
- `PATCH /api/arcs/:id` — Update problem arc & approaches
- `DELETE /api/arcs/:id` — Delete problem arc

#### 3D Sticky Wall (`/api/notes` — *All Private*)
- `GET /api/notes?page=1&limit=9&type=ALL` — Paginated aggregation pipeline (`ALL` / `W` / `L`)
- `GET /api/notes/:id` — Fetch single ownership-verified sticky note
- `POST /api/notes` — Create & pin sticky note
- `PATCH /api/notes/:id` — Update sticky note
- `DELETE /api/notes/:id` — Delete sticky note

#### Learn Progress (`/api/learn` — *All Private*)
- `GET /api/learn/progress` — Single-request fetch for `completedLessons` & `bookmarkedLessons`
- `PUT /api/learn/bookmarks/:lessonId` — Atomic `$addToSet` / `$pull` bookmark toggle
- `PUT /api/learn/completions/:lessonId` — Atomic `$addToSet` / `$pull` completion update
- `POST /api/learn/progress/sync` — One-time merge of legacy `localStorage` IDs into MongoDB

</details>

<details>
<summary><strong>🗄️ Click to expand MongoDB Schemas</strong></summary>

| Collection | Key Fields & Indexing | Design Purpose |
| :--- | :--- | :--- |
| `users` | `handle` (unique sparse), `email` (unique), `archetype`, `passwordHash` (`select: false`), `refreshToken`, `googleId` (unique sparse), `isProfileComplete` | Identity, persona onboarding, and secure credential/session storage |
| `arcs` | `user` (indexed), `title`, `quote`, `status` (`VILLAIN`/`MID`/`FINAL`), `tags[]`, `tapeColor`, `tapeText`, `approaches[]` (`tabName`, `name`, `language`, `code`) | Multi-approach problem tracking with `{ user, createdAt }` & `{ user, status, createdAt }` indexes |
| `notes` | `user` (indexed), `type` (`W`/`L`), `bgFront`, `language`, `title`, `quote`, `codeSnippet`, `tilt` | 3D Sticky Wall cards with fast user-scoped aggregation pagination |
| `learn_progress` | `user` (unique), `completedLessons[]`, `bookmarkedLessons[]`, `completedChapters[]`, `lastVisitedLesson`, `schemaVersion` | One lightweight document per user storing only lesson slug IDs—scalable for future curriculum updates |

</details>

---

## 💳 Plans & `V2.1` Roadmap

Pricing tiers are designed and showcased on the landing page (enforcement & payment gateway integration scheduled for upcoming versions):

| Plan | Price | Scope | Status |
| :--- | :--- | :--- | :--- |
| **Basic (`THE TALKING STAGE`)** | **₹0** / forever | Interactive `Learn` lessons + up to **5 Vision Board** notes + up to **5 Sticky Wall** notes | Active (no payment required) |
| **Premium (`LOCKED IN`)** | **₹49** / month (`≈ ₹1.6/day`) | **Unlimited** Vision Board notes & approaches, **Unlimited** Sticky Wall notes, **Unlimited** Learn bookmarks & progress | Waitlist / Payment Gateway Planned |

### Coming in `V2.1` & Beyond
- **Google OAuth Production Rollout:** Re-enable `/api/auth/google` once domain verification & OAuth consent publishing complete.
- **Payment Integration:** Activate the ₹49/month Premium tier & usage limit enforcement.
- **More `Learn` Lessons:** Expand the interactive DSA simulator beyond the initial 86+ syllabus modules.

---

## 💻 Run Locally

<details>
<summary><strong>⚙️ Setup Backend (<code>Arc/server</code>) & Frontend (<code>Arc/client</code>)</strong></summary>

### 1. Clone the Repository
```bash
git clone https://github.com/rajshahdev966/ARC-LOOP-LEVEL-UP.git
cd "ARC-LOOP-LEVEL-UP/Arc"
```

### 2. Start the Backend (`Arc/server`)
```bash
cd server
npm install
```
Create `Arc/server/src/.env`:
```env
PORT=3000
MONGO_URI=your_mongodb_atlas_connection_string
ACCESS_TOKEN_SECRET=your_access_jwt_secret
REFRESH_TOKEN_SECRET=your_refresh_jwt_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```
Run the server:
```bash
npm run dev
# → http://localhost:3000/api/health
```

### 3. Start the Frontend (`Arc/client`)
```bash
cd ../client
npm install
npm run dev
# → http://localhost:5173 (proxies /api/* to localhost:3000)
```

**Production Build:**
```bash
npm run build
npm run preview
```

</details>

---

## 🧑‍💻 Built By

- **GitHub:** [@rajshahdev966](https://github.com/rajshahdev966)
- **LinkedIn:** [Raj Shah](https://www.linkedin.com/in/rajshah-dev/)

---

<div align="center">

**⭐ Star this repository if your coding arc started in the Villain Era too.**

</div>
