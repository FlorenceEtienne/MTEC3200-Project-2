import { createContext, useContext, useState, type ReactNode } from 'react';

export type TemporaryAccountRole = 'attendee' | 'organizer';

type TemporaryAccount = {
  role: TemporaryAccountRole;
  name: string;
  organization?: string;
};

type TemporaryAccountContextValue = {
  account: TemporaryAccount | null;
  startTemporarySession: (account: TemporaryAccount) => void;
  endTemporarySession: () => void;
};

const TemporaryAccountContext = createContext<TemporaryAccountContextValue | null>(null);

export function TemporaryAccountProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<TemporaryAccount | null>(null);

  return (
    <TemporaryAccountContext.Provider
      value={{
        account,
        startTemporarySession: setAccount,
        endTemporarySession: () => setAccount(null),
      }}>
      {children}
    </TemporaryAccountContext.Provider>
  );
}

export function useTemporaryAccount() {
  const context = useContext(TemporaryAccountContext);
  if (!context) {
    throw new Error('useTemporaryAccount must be used inside TemporaryAccountProvider.');
  }
  return context;
}
