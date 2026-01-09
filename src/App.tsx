import React, { useState } from 'react';
import { ProviderLogin } from './components/ProviderLogin';
import { ProviderSignUp } from './components/ProviderSignUp';
import { ProviderDashboard } from './components/ProviderDashboard';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);

  if (!currentUser) {
    if (showSignUp) {
      return <ProviderSignUp onBackToLogin={() => setShowSignUp(false)} />;
    }
    return <ProviderLogin onLogin={setCurrentUser} onSignUp={() => setShowSignUp(true)} />;
  }

  return <ProviderDashboard user={currentUser} onLogout={() => setCurrentUser(null)} />;
}