import { EnrollModal } from '@/components/public/enroll/EnrollModal.jsx';
import { createContext, useContext, useState } from 'react';
export const EnrollModalContext = createContext(null);
export const EnrollModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const l = () => setIsOpen(true);
  const c = () => setIsOpen(false);
  return (
    <EnrollModalContext.Provider
      value={{
        openEnrollModal: l,
        closeEnrollModal: c,
      }}
    >
      {children}
      <EnrollModal open={isOpen} onClose={c} />
    </EnrollModalContext.Provider>
  );
};
export const useEnrollModal = () => {
  const e = useContext(EnrollModalContext);
  if (!e) throw new Error('useEnrollModal must be used within EnrollModalProvider');
  return e;
};
