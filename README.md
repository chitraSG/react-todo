# Task Manager — Week 2

Enhanced React task manager demonstrating styling, **styled-components**, hooks, **React.Fragment**, list **keys**, **React.memo**, and **refs** for DOM access.

## Week 2 changes (summary)

| Topic | Implementation |
|--------|------------------|
| **CSS** | Global tokens and layout in `src/index.css` and `src/App.css` (card, form, list). |
| **styled-components** | `src/components/Task.jsx` — task row, checkbox, title, and remove button use styled components. |
| **Hooks** | `TaskManager.jsx` uses `useState` for tasks and input; `useEffect` for mount/unmount logging, task-count logging, and `localStorage` persistence; `useCallback` for stable handlers used with `memo`. |
| **React.Fragment** | `TaskList.jsx` groups the heading + list (or empty state) without an extra DOM node. |
| **Keys** | `TaskList` maps tasks with `key={task.id}` on each `<li>`. |
| **React.memo** | `Task` and `TaskList` are wrapped in `memo` to reduce re-renders when props are unchanged. |
| **Refs** | `useRef` for the new-task input (focus on mount) and for the list section (`scrollIntoView` after adding a task). |

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended; project may warn below Vite’s stated engine — upgrade Node if `npm run dev` fails)

## Setup

```bash
cd task-manager
npm install
```

## Run (development)

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build (production)

```bash
npm run build
npm run preview
```

`preview` serves the production build locally for a quick check.

## Lint

```bash
npm run lint
```

## Project layout

```
src/
  App.jsx              # Root shell
  App.css              # Layout / form / list (non–styled-component styles)
  index.css            # Global variables and resets
  main.jsx
  components/
    TaskManager.jsx    # State, effects, refs, callbacks
    TaskList.jsx       # Fragment + keyed list + memo
    Task.jsx           # styled-components + memo
```

## Week 1 baseline

Week 1 introduced a basic task list; Week 2 adds the patterns above, persistence to `localStorage`, and a cohesive visual design.

## Browser console

On load and when tasks change, `TaskManager` logs short messages (mount, updates). Open DevTools → Console to verify `useEffect` behavior.
