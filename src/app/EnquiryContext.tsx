import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

interface EnquiryApi {
  open: boolean;
  openEnquiry: () => void;
  closeEnquiry: () => void;
}

const Ctx = createContext<EnquiryApi | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openEnquiry = useCallback(() => setOpen(true), []);
  const closeEnquiry = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, openEnquiry, closeEnquiry }), [open, openEnquiry, closeEnquiry]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useEnquiry(): EnquiryApi {
  const v = useContext(Ctx);
  if (!v) throw new Error('useEnquiry must be used inside EnquiryProvider');
  return v;
}
