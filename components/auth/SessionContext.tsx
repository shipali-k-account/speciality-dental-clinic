"use client";

import { createContext, useContext, type ReactNode } from "react";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

const SessionContext = createContext<SessionUser | null>(null);

export function SessionProvider({
  initialUser,
  children,
}: {
  initialUser: SessionUser | null;
  children: ReactNode;
}) {
  return (
    <SessionContext.Provider value={initialUser}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
