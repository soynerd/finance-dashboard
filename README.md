# Pulse Ledger

Pulse Ledger is a responsive finance dashboard built with React, Vite, Tailwind CSS, and Zustand. It is designed as a frontend-first project that feels like a small product rather than a static assignment screen. The app helps users review their financial summary, explore transactions, understand spending patterns, switch between viewer/admin roles, and interact with a realistic mock API layer.

## Live Demo

Active site:

- `https://finance-dashboard.soynerd.co.in`

## Core Features

### Dashboard Overview

- summary cards for total balance, income, and expenses
- a time-based balance trend view
- a category-based spending breakdown
- quick insight cards based on the transaction dataset

### Transactions Experience

- search by transaction title or account
- filtering by category and type
- sorting by date, amount, or title
- add, edit, and delete actions in admin mode
- auto-scroll to the form when editing an existing transaction
- account reuse through both text input and dropdown-style suggestions
- filtered export as CSV or PDF

### Role-Based UI

- `viewer` can inspect data but cannot modify transactions
- `admin` can add, edit, and delete transactions
- role switching is handled entirely on the frontend for demonstration

### UX Enhancements

- dark and light theme toggle
- local persistence for preferences and transaction data
- empty-state handling
- loading state while data is fetched
- syncing state while async actions are running
- error banner if the mock API layer fails

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Zustand
- custom SVG/CSS visualizations
- Local Storage

## How The Project Works

At a high level, the application is split into four layers:

1. `App.jsx`
   This is the page-level orchestrator. It wires the store to the UI, manages local filters and edit state, triggers the initial transaction load, and connects exports, form submission, and edit scroll behavior.

2. `src/store/useFinanceStore.js`
   This is the global state layer built with Zustand. It stores transactions, role, theme, loading/sync flags, and API error state. It is also the bridge between the UI and the mock API service.

3. `src/services/mockApi.js`
   This is the mock backend simulation. It exposes async functions for fetch, create, update, and delete. The rest of the app treats it like a service boundary rather than directly mutating data.

4. components and utilities
   Presentation is split into focused components such as the header, summary cards, charts, insights panel, transaction list, and transaction form. Reusable data logic like summary calculation, filtering, sorting, exports, and chart preparation is kept in utilities.

This separation keeps the project easier to reason about:

- the UI renders data
- the store manages app-level state
- the mock API simulates persistence and latency
- the utility layer transforms raw transaction data into dashboard-ready views

## Why A Mock API Is Used

The mock API exists to make the frontend architecture more realistic.

The mock API introduces that pattern without requiring a backend server.

### What The Mock API Simulates

The file `src/services/mockApi.js` simulates four backend operations:

- `fetchTransactions()`
- `createTransaction()`
- `updateTransaction()`
- `deleteTransaction()`

Each method:

- waits for a short artificial delay
- reads or writes transaction data from local storage
- returns a value as if it came from an API response

## State Management Design

Zustand is used because the application needs shared state, but not a heavy global architecture.

### Global State In The Store

The store keeps:

- `transactions`
- `role`
- `theme`
- `isLoading`
- `isSyncing`
- `error`
- `apiMode`

These values matter across multiple parts of the UI, so they belong in a shared store rather than isolated component state.

## Persistence Strategy

The project uses two local storage keys for two different responsibilities.

### `pulse-ledger-state`

This stores persistent UI preferences:

- selected role
- selected theme

### `pulse-ledger-api-transactions`

This stores the transaction list used by the mock API service.

## Export Design

There are two export options:

- CSV Export
- PDF Export

## Design Choices And Rationale

### Why Custom Visuals Instead Of A Chart Library

An earlier charting approach would have increased bundle size for a relatively small dashboard. Custom SVG/CSS visuals were a better fit because they:

- reduce dependency weight
- keep styling consistent with the rest of the UI
- are sufficient for the level of dashboard complexity needed here

### Why Role Switching Is Frontend-Only

The assignment only required simulated RBAC behavior, so the role system is intentionally UI-driven. This keeps the project focused while still demonstrating how access can affect interface behavior.

### Why The App Uses Seed Data

Seed data makes the dashboard immediately useful on first load. Users can understand the product without having to create sample transactions manually before the dashboard becomes meaningful.

## Project Structure

```text
src/
  components/
    ChartsSection.jsx
    Header.jsx
    InsightsPanel.jsx
    SummaryCards.jsx
    TransactionForm.jsx
    TransactionsSection.jsx
  data/
    seed.js
  services/
    mockApi.js
  store/
    useFinanceStore.js
  utils/
    export.js
    finance.js
  App.jsx
  main.jsx
  styles.css
```

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm

### Install

```bash
npm install
```

### Run In Development

```bash
npm run dev
```

### Run With Docker

The project also includes container support through `Dockerfile` and `compose.yml`.

Build and run the app with Docker Compose:

```bash
docker compose up --build
```

After the container starts, open:

```text
http://localhost:8080
```

To stop the container:

```bash
docker compose down
```

### Pull Prebuilt Docker Image

If you do not want to build the image locally, you can pull and run the published image directly.

Published image:

- `soynerd/finance-dashboard:1.0.0.RELEASE`

Pull the image manually:

```bash
docker pull soynerd/finance-dashboard:1.0.0.RELEASE
```

Run it directly:

```bash
docker run -d -p 8080:80 --name pulse-ledger soynerd/finance-dashboard:1.0.0.RELEASE
```

## Limitations

- the mock API is frontend-only and does not connect to a real backend
- data is stored per browser through local storage only
- authentication is not implemented
- role behavior is simulated in the UI rather than enforced by a server
- PDF export depends on the browser print workflow

## Future Improvements

If this project were extended further, useful next steps would be:

- connect the service layer to a real backend or hosted mock service
- add pagination or grouped transaction views
- support recurring transactions
- add date-range filtering
- add more advanced analytics and budgeting insights
- add tests for store actions and utility functions

## Verification

The project has been verified with:

```bash
npm run build
```
