import React, { createContext, useContext, useEffect, useReducer } from "react";
import { appReducer, initialAppState, type AppState, type AppAction } from "./appReducer";

const STORAGE_KEY = "react-timer-state";

const AppStateContext = createContext<AppState>(initialAppState);
const AppDispatchContext = createContext<React.Dispatch<AppAction>>(() => {});

function loadInitialState(): AppState {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...initialAppState, ...JSON.parse(stored) };
    }
  } catch {
    // ignore malformed storage
  }
  return initialAppState;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, undefined, loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>{children}</AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  return useContext(AppStateContext);
}

export function useAppDispatch() {
  return useContext(AppDispatchContext);
}
