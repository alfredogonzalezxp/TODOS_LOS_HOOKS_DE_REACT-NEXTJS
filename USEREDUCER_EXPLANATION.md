# What is the `useReducer` Hook?

The `useReducer` hook is React's advanced tool for **Complex State Management**. It is an alternative to `useState` that is better suited for state logic that involves multiple sub-values or when the next state depends on the previous one.

## Core Concepts
1.  **State**: The current value of your data (e.g., the list of transactions and total balance).
2.  **Action**: An object that describes *what happened* (e.g., `{ type: 'ADD_TRANSACTION', payload: ... }`).
3.  **Reducer**: A pure function that takes the current `state` and an `action`, and returns a *new state*.
4.  **Dispatch**: The function used to send actions to the reducer.

---

# How `useReducer` Works in this Project

In the `src/app/usereducer/page.tsx` file, we implement a **Financial Ledger** to demonstrate how to manage complex calculations in a centralized way.

## 1. Defining the Reducer
The reducer function is the brain of the component. Instead of multiple `useState` calls, one function handles everything:

```tsx
function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      // Calculate new balance, income, and expense in one go
      return { ...newState };
    case 'DELETE_TRANSACTION':
      // Remove item and recalculate totals
      return { ...updatedState };
    default:
      return state;
  }
}
```

## 2. Using the Hook
We initialize the state with a starting value and get back the `state` and a `dispatch` function:

```tsx
const [state, dispatch] = useReducer(reducer, initialState);
```

## 3. Dispatching Actions
When a user clicks a button, we "dispatch" an action instead of manually calculating values in the event handler:

```tsx
dispatch({ type: 'ADD_TRANSACTION', payload: newEntry });
```

---

# Why use `useReducer`?

| Feature | `useState` | `useReducer` |
| :--- | :--- | :--- |
| **Logic Location** | Inside event handlers | Inside the reducer function |
| **Readability** | Messy for complex state | Clean and predictable |
| **Testing** | Hard (tied to component) | Easy (pure function) |
| **Predictability** | Low (multiple setters) | High (state machine) |

By using `useReducer`, our ledger logic is decoupled from the UI, making it much easier to maintain as the app grows!
