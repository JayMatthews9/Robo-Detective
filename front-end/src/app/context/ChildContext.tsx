/**
 * @fileoverview React context and provider for tracking the currently selected child profile
 * within the Robo-Detective parent dashboard.
 *
 * @remarks
 * This context stores the active child’s ID and display name, persists them to
 * `sessionStorage` for session continuity, and provides helper functions to set
 * or reset the child selection.
 *
 * It is used throughout the parent-side experience (e.g., analytics, reports,
 * lesson tracking) to scope data to the currently selected child.
 *
 * Usage:
 * ```tsx
 * import { useChild } from "@/app/context/ChildContext";
 *
 * const { childId, displayName, setChild, resetChild } = useChild();
 * ```
 */

"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from "react";

/**
 * Context shape describing the selected child and helper actions.
 */
type ChildContextType = {
  childId: number | null;
  displayName: string | null;
  /**
   * Sets the active child profile and persists it in `sessionStorage`.
   *
   * @param id - The child's numeric ID.
   * @param name - The child's display name.
   */
  setChild: (id: number, name: string) => void;
  resetChild: () => void;
};

const ChildContext = createContext<ChildContextType>({
  childId: null,
  displayName: null,
  setChild: () => {},
  resetChild: () => {},
});

/**
 * Provides `ChildContext` to descendant components.
 *
 * @remarks
 * - Persists selected child data in `sessionStorage` to survive refreshes within a browser session.
 * - Defers rendering until mounted (`useEffect`) to avoid hydration mismatches in Next.js.
 *
 * @param props.children - Components that require access to child selection context.
 * @returns A React provider that manages the active child state.
 */
export const ChildProvider = ({ children }: { children: ReactNode }) => {
  const [childId, setChildId] = useState<number | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Only access sessionStorage on client
  useEffect(() => {
    setMounted(true);
    const storedId = sessionStorage.getItem("child_id");
    const storedName = sessionStorage.getItem("display_name");

    if (storedId) setChildId(Number(storedId));
    if (storedName) setDisplayName(storedName);
  }, []);

  /**
   * Updates the active child in state and sessionStorage.
   *
   * @param id - The child's numeric ID.
   * @param name - The child's display name.
   */
  const setChild = (id: number, name: string) => {
    sessionStorage.setItem("child_id", id.toString());
    sessionStorage.setItem("display_name", name);
    setChildId(id);
    setDisplayName(name);
  };

  /**
   * Clears the current child from both state and sessionStorage.
   */
  const resetChild = () => {
    sessionStorage.removeItem("child_id");
    sessionStorage.removeItem("display_name");
    setChildId(null);
    setDisplayName(null);
  };

  const value = useMemo(
    () => ({ childId, displayName, setChild, resetChild }),
    [childId, displayName]
  )

  // Only render children after mounted to prevent hydration errors
  if (!mounted) return null;

  return (
    <ChildContext.Provider value={value}>
      {children}
    </ChildContext.Provider>
  );
};

/**
 * Hook to access the {@link ChildContext}.
 *
 * @example
 * ```tsx
 * const { childId, displayName, setChild, resetChild } = useChild();
 * ```
 */
export const useChild = () => useContext(ChildContext);
