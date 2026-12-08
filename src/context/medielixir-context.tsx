import { createContext, useContext, useEffect, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

import { ADMIN_SESSION_KEY, CONTENT_STORAGE_KEY, DEFAULT_CONTENT, type CollectionKey, type ManagedRecord, type MedielixirContent } from "@/lib/medielixir-data";

interface MedielixirContextValue {
  content: MedielixirContent;
  updateContent: Dispatch<SetStateAction<MedielixirContent>>;
  replaceCollection: (key: CollectionKey, records: ManagedRecord[]) => void;
  addEnquiry: (enquiry: Omit<MedielixirContent["enquiries"][number], "id" | "date" | "status">) => void;
  ready: boolean;
  authenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const MedielixirContext = createContext<MedielixirContextValue | null>(null);

function isContent(value: unknown): value is MedielixirContent {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<MedielixirContent>;
  return Boolean(
    candidate.settings &&
      candidate.hero &&
      candidate.about &&
      candidate.digital &&
      candidate.legal &&
      candidate.profile &&
      Array.isArray(candidate.services) &&
      Array.isArray(candidate.camps) &&
      Array.isArray(candidate.programs) &&
      Array.isArray(candidate.benefits) &&
      Array.isArray(candidate.gallery) &&
      Array.isArray(candidate.testimonials) &&
      Array.isArray(candidate.statistics) &&
      Array.isArray(candidate.enquiries),
  );
}

export function MedielixirProvider({ children }: { children: ReactNode }) {
  const [content, updateContent] = useState<MedielixirContent>(DEFAULT_CONTENT);
  const [ready, setReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONTENT_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isContent(parsed)) updateContent(parsed);
      }
      setAuthenticated(window.localStorage.getItem(ADMIN_SESSION_KEY) === "true");
    } catch {
      updateContent(DEFAULT_CONTENT);
      setAuthenticated(false);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
    } catch {
      // Private browsing or a full storage quota should not stop the demo experience.
    }
  }, [content, ready]);

  const replaceCollection = (key: CollectionKey, records: ManagedRecord[]) => {
    updateContent((current) => ({ ...current, [key]: records }) as MedielixirContent);
  };

  const addEnquiry: MedielixirContextValue["addEnquiry"] = (enquiry) => {
    const id = `ME-${String(Date.now()).slice(-6)}`;
    updateContent((current) => ({
      ...current,
      enquiries: [{ ...enquiry, id, date: new Date().toISOString().slice(0, 10), status: "New" }, ...current.enquiries],
    }));
  };

  const login = (username: string, password: string) => {
    if (username !== content.profile.username || password !== content.profile.password) return false;
    try {
      window.localStorage.setItem(ADMIN_SESSION_KEY, "true");
    } catch {
      // The in-memory session remains available even when browser storage is blocked.
    }
    setAuthenticated(true);
    return true;
  };

  const logout = () => {
    try {
      window.localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Continue with the in-memory session reset.
    }
    setAuthenticated(false);
  };

  const value = useMemo(
    () => ({ content, updateContent, replaceCollection, addEnquiry, ready, authenticated, login, logout }),
    [content, ready, authenticated],
  );

  return <MedielixirContext.Provider value={value}>{children}</MedielixirContext.Provider>;
}

export function useMedielixir() {
  const context = useContext(MedielixirContext);
  if (!context) throw new Error("useMedielixir must be used inside MedielixirProvider");
  return context;
}