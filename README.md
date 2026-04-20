# HR Workflow Designer

## 1. Project Overview

This is a frontend prototype of an HR Workflow Designer, built with React, TypeScript, Vite, Tailwind CSS, and React Flow. It gives users a drag-and-drop canvas to visually build and configure HR processes (like onboarding flows or approval chains). I also wired up a mock API to simulate how the frontend would interact with a real backend during a workflow simulation.

## 2. Quick Start

You'll just need Node.js installed. Run the following commands to get the dev server going:

```bash
# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

> Note: The API is mocked locally on the client side, so you don't need to spin up a separate backend or database to test out the simulation features.

## 3. Architecture & Separation of Concerns

I focused on keeping the codebase modular so it's easy to scale or hook up to a real database later.

- **State Management:** The core graph data (nodes, edges, etc.) lives inside a custom `useWorkflow` hook. This keeps the React Flow logic centralized and out of the UI components.
- **Canvas vs. Forms:** The visual canvas (`WorkflowCanvas.tsx`) and the side panel forms (`ConfigPanel.tsx`) are completely separate. The forms just read the `selectedNode` prop and trigger updates, which prevents the whole app from re-rendering every time you type in a text box.
- **API Layer:** All backend calls are isolated in `mockApi.ts`. When it's time to connect a real backend, you just swap out the mock promises for actual fetch or Axios calls without having to touch the UI code.

## 4. Folder Structure

```text
src/
├── api/
│   └── mockApi.ts   # Handles mock latency and workflow validation
├── components/
│   ├── Sidebar.tsx  # The drag-and-drop node menu
│   ├── canvas/      # React Flow wrapper and custom node designs
│   │   ├── WorkflowCanvas.tsx
│   │   └── nodes/
│   └── forms/
│       ├── ConfigPanel.tsx  # Dynamic right-sidebar settings
│       └── SandboxPanel.tsx # Bottom panel for the execution log
├── hooks/
│   └── useWorkflow.ts # Core state and React flow handlers
├── types/
│   └── workflow.ts  # TypeScript interfaces for nodes and API payloads
├── App.tsx
└── index.css        # Tailwind setup
```

## 5. Key Design Decisions

- **Keeping it modular:** The React Flow canvas is totally isolated from the sidebar and sandbox. This makes it much easier to swap things out or add new panels if requirements change.
- **Strict Typing:** I went heavy on TypeScript interfaces (`StartNodeData`, `TaskNodeData`, etc.) so the app knows exactly what data shape to expect. It catches errors early and makes sure the JSON we send to the mock backend is always valid.
- **Function over flash:** I intentionally avoided a "bubbly" consumer app look. I used muted colors and clear borders so it feels like a real, data-dense enterprise tool (similar to AWS Step Functions or Jira).
- **Backend-driven validation:** I put the workflow validation logic inside the `mockApi` instead of the React UI components. In a real application, the server should be the ultimate source of truth for whether a workflow is valid, so I modeled it that way here.

## 6. Testing the Workflow (The Sandbox)

To see the app in action, use the "Testing Sandbox" panel at the bottom of the screen.

When you click "Run Simulation", the frontend grabs the current React Flow graph, turns it into JSON, and sends it to the mock `/simulate` endpoint. The mock API walks through the graph from the Start node, checks for broken links or infinite loops, and spits back an execution log. The UI then maps that log into a step-by-step timeline so you can see if the flow works.

## 7. Trade-offs & Future Improvements

Since this was time-boxed, I had to leave a few things out. If I were pushing this to production, here is what I would tackle next:

- **Proper Testing:** Add end-to-end tests with Cypress or Playwright for the drag-and-drop interactions, plus Jest tests for the `useWorkflow` logic.
- **Real Backend:** Ditch the mock API and wire the app up to a real Node.js/Express or Python FastAPI server with a PostgreSQL database.
- **Canvas UX Polish:** Add a mini-map for large workflows, keyboard shortcuts (like undo/redo), and show validation errors directly on the nodes themselves rather than just in the sandbox log.
