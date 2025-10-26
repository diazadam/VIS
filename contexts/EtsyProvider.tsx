import React, { createContext, useState, useContext, ReactNode } from 'react';

interface EtsyContextType {
  isConnected: boolean;
  shopName: string | null;
  connect: () => void;
  disconnect: () => void;
}

const EtsyContext = createContext<EtsyContextType | undefined>(undefined);

export const EtsyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [shopName, setShopName] = useState<string | null>(null);

  const connect = () => {
    // In a real app, this would trigger the OAuth flow.
    // Here, we'll just simulate a successful connection.
    setIsConnected(true);
    setShopName('ArtisanCraftsCo');
  };

  const disconnect = () => {
    setIsConnected(false);
    setShopName(null);
  };

  return (
    <EtsyContext.Provider value={{ isConnected, shopName, connect, disconnect }}>
      {children}
    </EtsyContext.Provider>
  );
};

export const useEtsy = (): EtsyContextType => {
  const context = useContext(EtsyContext);
  if (context === undefined) {
    throw new Error('useEtsy must be used within an EtsyProvider');
  }
  return context;
};
