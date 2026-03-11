# What is the `useMemo` Hook?

The `useMemo` hook is React's tool for **Performance Optimization via Memoization**. It allows you to "remember" the result of an expensive calculation so it doesn't have to run on every single re-render.

## Core Concepts
1.  **Expensive Calculation**: Any function that takes a noticeable amount of time to run (e.g., sorting 10,000 items, complex mathematical transformations).
2.  **Memoization**: A technique where you cache the result of a function call and return the cached result when the same inputs occur again.
3.  **Dependency Array**: `useMemo` will only re-calculate the value when one of the items in its dependency array changes.

---

# How `useMemo` Works in this Project

In the `src/app/usememo/page.tsx` file, we implement an **Analytics Lab** to demonstrate the impact of memoization on UI responsiveness.

## 1. Defining the Expensive Work
We have a function that filters and reduces a large dataset. Without optimization, this work happens every time *anything* in the component changes:

```tsx
const result = runExpensiveCalculation(rawData, search);
```

## 2. Applying `useMemo`
We wrap the calculation in `useMemo`. Now, it only runs if `rawData` or the `search` query changes:

```tsx
const result = useMemo(() => {
  return runExpensiveCalculation(rawData, search);
}, [rawData, search]);
```

## 3. The "Butter Smooth" Effect
In the Lab, we have a "Re-render Trigger" button (a simple counter). 
- **Without useMemo**: Clicking the counter causes the expensive calculation to run again, creating a visible "lag" in the UI.
- **With useMemo**: Clicking the counter is instant, because React skips the expensive calculation and uses the previous result!

---

# When to use `useMemo`?

> [!TIP]
> Don't use `useMemo` for every calculation! It has its own overhead.

1.  **Heavy Processing**: When the function takes > 1ms of CPU time.
2.  **Referential Equality**: When you need to pass an object/array to a memoized child component (`React.memo`) and want to prevent unnecessary renders.
3.  **Data Transformation**: When derived state (like a filtered list) is used in multiple places.

---

# `useState` vs `useMemo`

| Feature | `useState` | `useMemo` |
| :--- | :--- | :--- |
| **Purpose** | Store data that changes | Optimize data transformations |
| **Trigger Re-render?** | Yes | No |
| **Initial Value** | Set once | Calculated every time deps change |

By using `useMemo`, we ensure our "Analytics Lab" remains responsive even when handling tens of thousands of data points!
