# What is the `useContext` Hook?

The `useContext` hook is React's solution for **Global State Management**. It allows you to share data between components without "Prop Drilling" (passing data through many intermediate components that don't need it).

## Core Concepts
1.  **Context**: A "store" that holds data outside the normal component tree.
2.  **Provider**: A special component that "wraps" your application and makes the data available to every child inside it.
3.  **Consumer**: Any component that uses the `useContext` hook to "reach out" and grab the data from the Provider.

---

# How `useContext` Works in this Project

In this project, we use `useContext` to manage the user's **visual preferences** (theme and accent color) across the whole app.

## 1. Creating the Context
In `src/context/AppContext.tsx`, we define the shape of our data and create the context:

```tsx
const AppContext = createContext<AppContextType | undefined>(undefined);
```

## 2. The Provider Pattern
We create an `AppProvider` component that stores the state using `useState`, but shares it via the `AppContext.Provider`:

```tsx
export function AppProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  // ... other states
  return (
    <AppContext.Provider value={{ theme, setTheme, ... }}>
      {children}
    </AppContext.Provider>
  );
}
```

## 3. Global Wrapping
In `src/app/layout.tsx`, we wrap the entire `{children}` of the app in this provider. This ensures the Navbar, Home page, and every other route can see the same data.

## 4. Consuming the Data (The Hook)
Inside any component, we simply call our custom `useApp` hook (which uses `useContext` internally) to get the data:

```tsx
const { theme, setTheme } = useApp();
```

---

# Why is this better than Props?

| Feature | Prop Drilling | `useContext` |
| :--- | :--- | :--- |
| **Complexity** | High (passing through 5+ levels) | Low (direct access) |
| **Maintenance** | Difficult (fixing every middle component) | Easy (change in one place) |
| **Performance** | Good (standard React behavior) | Great (re-renders only consumers) |

By implementing `useContext`, our **Navbar** and **Control Center** are perfectly synchronized without even knowing each other exists!
