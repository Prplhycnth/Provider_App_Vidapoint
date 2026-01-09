import React, { useState } from 'react';
import { DashboardOverview } from './DashboardOverview';
import { PatientManagement } from './PatientManagement';
import { AppointmentManager } from './AppointmentManager';
import { ReportsSection } from './ReportsSection';
import { InterFacilityPortal } from './InterFacilityPortal';
import { GeographicAnalytics } from './GeographicAnalytics';
import { SettingsDialog } from './SettingsDialog';
import { Button } from './ui/button';
import { 
  Home, 
  Users, 
  Calendar, 
  FileText, 
  Share2,
  Heart,
  User,
  Map,
  Settings
} from 'lucide-react';

interface ProviderDashboardProps {
  user: any;
  onLogout: () => void;
}

export function ProviderDashboard({ user, onLogout }: ProviderDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showSettings, setShowSettings] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'patients', label: 'Patient Management', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'analytics', label: 'Geographic Analytics', icon: Map },
    { id: 'portal', label: 'Inter-Facility Portal', icon: Share2 }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview user={user} />;
      case 'patients':
        return <PatientManagement user={user} />;
      case 'appointments':
        return <AppointmentManager user={user} />;
      case 'reports':
        return <ReportsSection user={user} />;
      case 'analytics':
        return <GeographicAnalytics user={user} />;
      case 'portal':
        return <InterFacilityPortal user={user} />;
      default:
        return <DashboardOverview user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="bg-blue-600 p-2 rounded-lg mr-3">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">VidaPoint</h1>
                <p className="text-sm text-gray-500">Provider Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.role}</p>
                <p className="text-xs text-gray-400">{user.facilityName}</p>
              </div>
              <div className="bg-gray-100 p-2 rounded-full">
                <User className="h-5 w-5 text-gray-600" />
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShowSettings(true)}
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Navigation Tabs */}
        <nav className="flex space-x-1 mb-6 bg-white p-1 rounded-lg shadow-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-md text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Content */}
        <main>
          {renderContent()}
        </main>
      </div>

      {/* Settings Dialog */}
      <SettingsDialog 
        open={showSettings}
        onOpenChange={setShowSettings}
        user={user}
        onLogout={onLogout}
      />
    </div>
  );
}