import React, { useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { Dashboard } from './components/pages/Dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'pulse':
        return (
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Mental Health Pulse</h1>
            <p className="text-textMuted">Detailed mental health analytics and survey management coming soon...</p>
          </div>
        );
      case 'standups':
        return (
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Async Standups</h1>
            <p className="text-textMuted">Complete standup management and team summaries coming soon...</p>
          </div>
        );
      case 'wellness':
        return (
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Wellness Marketplace</h1>
            <p className="text-textMuted">Full wellness vendor marketplace and booking system coming soon...</p>
          </div>
        );
      case 'bonding':
        return (
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Team Bonding</h1>
            <p className="text-textMuted">Complete team bonding activity management coming soon...</p>
          </div>
        );
      case 'analytics':
        return (
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Analytics Dashboard</h1>
            <p className="text-textMuted">Advanced analytics and reporting features coming soon...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </AppShell>
  );
}

export default App;