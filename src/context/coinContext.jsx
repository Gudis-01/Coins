import React, { createContext, useContext, useState } from 'react';

const CoinContext = createContext();

export function CoinProvider({ children }) {
  const [sortOrder, setSortOrder] = useState('ascending');
  const [limit, setLimit] = useState(null);

  const handleSortChange = (order) => {
    setSortOrder(order);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
  };

  return (
    <CoinContext.Provider value={{
      sortOrder,
      limit,
      handleSortChange,
      handleLimitChange
    }}>
      {children}
    </CoinContext.Provider>
  );
}

export const useCoinContext = () => {
  const context = useContext(CoinContext);
  if (!context) {
    throw new Error('useCoinContext must be used within a CoinProvider');
  }
  return context;
};