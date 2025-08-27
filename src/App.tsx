import React, { useReducer, useRef, useMemo, useCallback } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { Card } from "./components/Card";

// ---------- Reducer ----------
type CounterState = { count: number };
type CounterAction = { type: "increment" } | { type: "decrement" } | { type: "reset"; payload: number };

function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "decrement": return { count: state.count - 1 };
    case "reset": return { count: action.payload };
    default: return state;
  }
}

// ---------- Main ----------
function AppContent() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  const { theme, toggleTheme } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);

  const doubleValue = useMemo(() => state.count * 2, [state.count]);

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div
      style={{
        background: theme === "light" ? "#f0f0f0" : "#1e1e1e",
        color: theme === "light" ? "#000" : "#fff",
        minHeight: "100vh",
        padding: "2rem",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <Card title="useReducer" headingLevel="h1">
        <h4>Contador: {state.count}</h4>
        <button onClick={() => dispatch({ type: "increment" })}>+</button>
        <button onClick={() => dispatch({ type: "decrement" })}>-</button>
        <button onClick={() => dispatch({ type: "reset", payload: 0 })}>Reset</button>
      </Card>

      <Card title="useMemo" headingLevel="h2">
        <p>Dobro do contador: {doubleValue}</p>
        <small>Recalcula só quando count muda</small>
      </Card>

      <Card title="useRef" headingLevel="h3">
        <input ref={inputRef} placeholder="Digite aqui..." />
        <button onClick={focusInput}>Focar Input</button>
      </Card>

      <Card title="useCallback" headingLevel="h4">
        <button onClick={focusInput}>Usar função memorizada</button>
        <p>A função `focusInput` não é recriada a cada render.</p>
      </Card>

      <Card title="useContext" headingLevel="h5">
        <p>Tema atual: {theme}</p>
        <button onClick={toggleTheme}>Trocar Tema</button>
      </Card>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
