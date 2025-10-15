import React, { useState, useRef } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import DepartmentPage from './components/DepartmentPage';
import DataExplorerPage from './components/DataExplorerPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { Department } from './constants';

export type Page = 'login' | 'dashboard' | Department | 'data-explorer';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const handleLogin = () => {
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentPage('login');
  };

  const navigateToDepartment = (department: Department) => {
    setCurrentPage(department);
  };

  const navigateToDashboard = () => {
    setCurrentPage('dashboard');
  };

  const navigateToDataExplorer = () => {
    setCurrentPage('data-explorer');
  };

  const openSidebar = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    closeTimer.current = window.setTimeout(() => {
      setSidebarOpen(false);
    }, 200);
  };

  if (currentPage === 'login') {
    return (
      <div className="bg-[#1F2937] min-h-screen">
        <LoginPage onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#1F2937] text-[#E0E1DD] font-sans overflow-hidden">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onMouseEnter={openSidebar} 
        onMouseLeave={closeSidebar} 
        currentPage={currentPage}
        onNavigateToDashboard={navigateToDashboard}
        onNavigateToDepartment={navigateToDepartment}
        onNavigateToDataExplorer={navigateToDataExplorer}
      />
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        <div className="sticky top-0 z-30 bg-[#1F2937]/80 backdrop-blur-sm p-6">
          <Header 
            onLogoEnter={openSidebar} 
            onLogoLeave={closeSidebar}
            onLogout={handleLogout} 
          />
        </div>
        <main className="flex-1 p-6 pt-0">
          {currentPage === 'dashboard' ? (
            <Dashboard onNavigateToDepartment={navigateToDepartment} />
          ) : currentPage === 'data-explorer' ? (
            <DataExplorerPage />
          ) : (
            <DepartmentPage department={currentPage as Department} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;