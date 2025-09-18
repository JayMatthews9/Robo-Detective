"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from "react";

type ChildContextType = {
  childId: number | null;
  displayName: string | null;
  setChild: (id: number, name: string) => void;
  resetChild: () => void;
};

const ChildContext = createContext<ChildContextType>({
  childId: null,
  displayName: null,
  setChild: () => {},
  resetChild: () => {},
});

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

  const setChild = (id: number, name: string) => {
    sessionStorage.setItem("child_id", id.toString());
    sessionStorage.setItem("display_name", name);
    setChildId(id);
    setDisplayName(name);
  };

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

export const useChild = () => useContext(ChildContext);
