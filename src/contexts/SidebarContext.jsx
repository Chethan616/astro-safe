import React, { createContext, useContext, useState } from 'react';

const SidebarContext = createContext();

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};

export const SidebarProvider = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const hideSidebar = () => {
    setIsHidden(true);
  };

  const showSidebar = () => {
    setIsHidden(false);
  };

  const toggleVisibility = () => {
    setIsHidden(!isHidden);
  };

  return (
    <SidebarContext.Provider value={{
  // Backwards compatible: expose both boolean and alias
  isSidebarOpen: !isHidden,
      isCollapsed,
      isHidden,
      toggleSidebar,
      hideSidebar,
      showSidebar,
      toggleVisibility
    }}>
      {children}
    </SidebarContext.Provider>
  );
};
