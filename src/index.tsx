import React from 'react';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>{children}</>
);

export * from './components';
export * from './screens';
export { theme } from './theme';

export default AppProvider;
