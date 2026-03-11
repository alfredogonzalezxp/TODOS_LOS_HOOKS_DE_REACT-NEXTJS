# What is the `useState` Hook?

The `useState` hook is a fundamental piece of React's Hooks API. It allows functional components to "remember" data between renders. Before hooks, functional components were stateless; `useState` changed that by providing a way to add local state to them.

## Core Concepts
1.  **Memory**: When a function component runs, its variables are normally "forgotten" once the function finishes. `useState` tells React to keep track of a specific piece of data even after the function finishes executing.
2.  **State and Setter**: Invoking `useState` returns an array with exactly two items:
    - **Current value**: The piece of data you want to track.
    - **Setter function**: A specialized function used to update the data and trigger a re-render.
3.  **Automatic Updates**: When you use the setter function, React automatically calls your component function again with the new value, ensuring the UI always reflects the current data.

---

# How `useState` Works in this Project

In the `src/app/page.tsx` file, we use the `useState` hook to manage the data and interactivity of the Task Dashboard. Here is a breakdown of how it functions:

## 1. The `"use client"` Directive
At the very top of the file, we have `"use client";`. 
- **Why?** In Next.js (App Router), components are Server Components by default. Hooks like `useState` only work on the client side (in the browser). This directive tells Next.js to render this component on the client.

## 2. Initializing State
We define three different states to manage the UI:

```tsx
const [tasks, setTasks] = useState<Task[]>(initialData); // Manages the list of tasks
const [newTask, setNewTask] = useState("");              // Manages the text in the input field
const [filter, setFilter] = useState("all");             // Manages the current visibility filter
```

- **`tasks`**: An array of objects. When this changes, React re-renders the list.
- **`newTask`**: A simple string. It is "synced" with the input field (Controlled Component).
- **`filter`**: A string that determines which tasks to show.

## 3. Updating State (Immutability)
React requires us to treat state as **immutable**. We never modify the original variable; we always provide a **new copy**.

### Adding a Task
```tsx
setTasks([...tasks, task]);
```
- We use the "spread operator" (`...`) to take all existing tasks and add a new one at the end, creating a brand new array.

### Toggling Completion
```tsx
setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
```
- We use `.map()` to create a new array. If the ID matches, we create a new version of that object with the `completed` property flipped.

### Deleting a Task
```tsx
setTasks(tasks.filter(t => t.id !== id));
```
- We use `.filter()` to create a new array that excludes the task we want to delete.

## 4. Derived State
Notice that we don't have a `filteredTasks` state. Instead, we calculate it during the render:

```tsx
const filteredTasks = tasks.filter(t => {
  if (filter === "active") return !t.completed;
  if (filter === "completed") return t.completed;
  return true;
});
```
- **Pro Tip**: If a value can be calculated from existing state (like `tasks` and `filter`), don't create a new state for it. This keeps your data "in sync" automatically.

## 5. Triggering Re-renders
Every time you call a "set" function (e.g., `setTasks(...)`), React notices the change, computes the difference in the UI, and updates the DOM efficiently to show the new data.
