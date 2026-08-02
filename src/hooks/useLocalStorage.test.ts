import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useLocalStorage } from "./useLocalStorage";

describe("useLocalStorage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("returns the initial value when nothing is stored", () => {
    const { result } = renderHook(() => useLocalStorage("test-key", 42));
    expect(result.current[0]).toBe(42);
  });

  it("persists updates to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("test-key", 0));
    act(() => result.current[1](7));
    expect(result.current[0]).toBe(7);
    expect(window.localStorage.getItem("test-key")).toBe("7");
  });

  it("reads a previously stored value on mount", () => {
    window.localStorage.setItem("test-key", JSON.stringify("hello"));
    const { result } = renderHook(() => useLocalStorage("test-key", "default"));
    expect(result.current[0]).toBe("hello");
  });
});
