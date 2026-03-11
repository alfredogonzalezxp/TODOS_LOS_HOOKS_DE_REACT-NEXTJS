# What is the `useCallback` Hook?

The `useCallback` hook is React's tool for **Function Memoization**. It returns a memoized version of a callback function that only changes if one of the dependencies has changed.

## Core Concepts
1.  **Stable References**: In JavaScript, functions are objects. Every time a component re-renders, a regular function defined inside it is a *new* object with a different memory address.
2.  **Child Memoization**: If you pass a "new" function to a child component, that child will re-render even if it's wrapped in `React.memo`, because its props have technically changed.
3.  **useCallback Solves This**: It "locks" the function reference so it stays the same across re-renders, allowing memoized children to successfully skip rendering.

---

# How `useCallback` Works in this Project

In the `src/app/usecallback/page.tsx` file, we implement a **Mega-Form Optimizer** to demonstrate how to keep complex forms responsive.

## 1. The Memoized Child
We have a `MemoizedInput` component wrapped in `React.memo`. It only re-renders if its `value` or `onChange` prop changes:

```tsx
const MemoizedInput = React.memo(({ label, value, onChange }) => {
  // ...
});
```

## 2. The Stable Handler
We wrap our change handlers in `useCallback`. This ensures `handleNameChange` has the same identity every time the parent re-renders:

```tsx
const handleNameChange = useCallback((val) => {
  setName(val);
}, []); // Empty deps because it doesn't depend on any changing state
```

## 3. The Performance Difference
In the Optimizer dashboard:
- **RAW MODE**: Typing in field A causes field B and C to also re-render (since their handlers are re-created).
- **OPTIMIZED MODE**: Typing in field A *only* re-renders field A. Field B and C remain untouched because their handler references are stable!

---

# When to use `useCallback`?

> [!IMPORTANT]
> `useCallback` is mostly useless if you are not passing the function to a component wrapped in `React.memo`.

1.  **Passing to Memoized Children**: The primary use case.
2.  **Dependency for other Hooks**: If a function is used inside a `useEffect` dependency array, it must be stable to prevent effect loops.
3.  **Large Lists**: When passing handlers to many list items, stable references drastically reduce render time.

---

# `useMemo` vs `useCallback`

| Feature | `useMemo` | `useCallback` |
| :--- | :--- | :--- |
| **Returns** | Result of a function (value/object) | The function itself |
| **Purpose** | Cache values / objects | Cache function identities |
| **Syntax** | `useMemo(() => compute(), [deps])` | `useCallback(() => { ... }, [deps])` |

By using `useCallback`, we ensure our forms remain highly performant regardless of how many fields or complex logic we add!
