# What is the `useEffect` Hook?

The `useEffect` hook is React's primary tool for handling **Side Effects**. A side effect is anything that happens "outside" of the component's pure rendering logic, such as:
- Fetching data from an API.
- Setting up a subscription or timer.
- Manually changing the DOM.
- Logging to the console.

## Core Concepts
1.  **Synchronization**: `useEffect` lets you synchronize a component with an external system (the network, the browser window, or a global variable).
2.  **Timing**: It runs **after** the render is committed to the screen. This ensures your component's logic doesn't block the visual update.
3.  **Lifecycle Simulation**: It combines the functionality of traditional class lifecycle methods like `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`.

---

# How `useEffect` Works in this Project

In the `src/app/useeffect/page.tsx` file, we implement a "Deep Space Monitor" to demonstrate the three most common ways to use this hook.

## 1. On Mount (Empty Dependency Array)
```tsx
useEffect(() => {
  addLog("System initialized.");
  window.addEventListener("resize", handleResize);
  
  return () => window.removeEventListener("resize", handleResize);
}, []); // <--- Empty array means "Run once on mount"
```
- **What it does**: This effect runs exactly once when the component first appears.
- **The Cleanup**: The `return` statement provides a **cleanup function**. This is critical—it runs when the component is destroyed (unmounted) to remove the event listener and prevent memory leaks.

## 2. On Every Update (or Interval)
```tsx
useEffect(() => {
  const interval = setInterval(() => {
    setMetrics({ ... });
  }, 2000);

  return () => clearInterval(interval);
}, []);
```
- **What it does**: Here, we use an interval to simulate real-time data fetching. 
- **The Cleanup**: Just like the listener, we must `clearInterval` when the user leaves the page, otherwise the timer would keep running forever in the background!

## 3. With Dependencies (Tracking Changes)
```tsx
useEffect(() => {
  if (metrics.cpu > 20) {
    addLog("Alert: High CPU usage!");
  }
}, [metrics.cpu]); // <--- Runs only when metrics.cpu changes
```
- **What it does**: This effect "watches" the `metrics.cpu` state. It doesn't run unless that specific value changes.
- **Why use it?**: This is perfect for triggers, alerts, or updating one piece of state based on another.

---

# Summary of Functionality

| Feature | `useState` | `useEffect` |
| :--- | :--- | :--- |
| **Purpose** | Store and update data | Interact with external systems |
| **Trigger** | Calling the setter function | Render finish + Dependency change |
| **Clean-up** | Not applicable | Returns a cleanup function |

By combining these two hooks, we create a dashboard that feels "alive"—it has its own data (`useState`) and it reacts to the outside world (`useEffect`).
