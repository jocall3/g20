import React, { createContext, useState, ReactNode } from 'react';
import { View } from '../types';

interface DataContextType {
  customBackgroundUrl: string | null;
  setCustomBackgroundUrl: (url: string | null) => void;
  activeIllusion: string | null;
  setActiveIllusion: (illusion: string | null) => void;
}

export const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [customBackgroundUrl, setCustomBackgroundUrl] = useState<string | null>(null);
  const [activeIllusion, setActiveIllusion] = useState<string | null>('aurora');

  return (
    <DataContext.Provider value={{ 
      customBackgroundUrl, 
      setCustomBackgroundUrl, 
      activeIllusion, 
      setActiveIllusion 
    }}>
      {children}
    </DataContext.Provider>
  );
};
