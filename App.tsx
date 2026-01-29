
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Pricing from './components/Pricing';
import DevicesView from './components/Devices';
import { ViewType } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [selectedRoom, setSelectedRoom] = useState('living');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Simple route handling
  const renderView = () => {
    if (!isLoggedIn && activeView !== 'login') {
      return <Login onSuccess={() => { setIsLoggedIn(true); setActiveView('dashboard'); }} />;
    }

    switch (activeView) {
      case 'dashboard':
        return <Dashboard room={selectedRoom} />;
      case 'devices':
        return <DevicesView room={selectedRoom} />;
      case 'login':
        return <Login onSuccess={() => { setIsLoggedIn(true); setActiveView('dashboard'); }} />;
      case 'pricing':
        return <Pricing onBack={() => setActiveView('dashboard')} />;
      default:
        return <Dashboard room={selectedRoom} />;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      setActiveView={setActiveView}
      selectedRoom={selectedRoom}
      setSelectedRoom={setSelectedRoom}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
