import { createContext, useContext, useState, type ReactNode } from 'react';
import { DEMO_INVESTIGATIONS } from '../data/investigations';
import type { Investigation, InvestigationStatus } from '../types/tracebit';

interface InvestigationContextValue {
  investigations: Investigation[];
  getInvestigation: (id: string) => Investigation | undefined;
  updateStatus: (id: string, status: InvestigationStatus) => void;
  updateAssignee: (id: string, assignee: string) => void;
  addNote: (id: string, content: string) => void;
}

const InvestigationContext = createContext<InvestigationContextValue | null>(null);

export function InvestigationProvider({ children }: { children: ReactNode }) {
  const [investigations, setInvestigations] = useState<Investigation[]>(DEMO_INVESTIGATIONS);

  const getInvestigation = (id: string) => investigations.find((inv) => inv.id === id);

  const updateStatus = (id: string, status: InvestigationStatus) => {
    setInvestigations((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status } : inv))
    );
  };

  const updateAssignee = (id: string, assignee: string) => {
    setInvestigations((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, assignee } : inv))
    );
  };

  const addNote = (id: string, content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    setInvestigations((prev) =>
      prev.map((inv) =>
        inv.id === id
          ? {
              ...inv,
              notes: [
                ...inv.notes,
                {
                  id: `note-${Date.now()}`,
                  author: 'Developer',
                  timestamp: 'Just now',
                  content: trimmed,
                },
              ],
            }
          : inv
      )
    );
  };

  return (
    <InvestigationContext.Provider
      value={{
        investigations,
        getInvestigation,
        updateStatus,
        updateAssignee,
        addNote,
      }}
    >
      {children}
    </InvestigationContext.Provider>
  );
}

export function useInvestigations(): InvestigationContextValue {
  const ctx = useContext(InvestigationContext);
  if (!ctx) {
    throw new Error('useInvestigations must be used within an InvestigationProvider');
  }
  return ctx;
}
