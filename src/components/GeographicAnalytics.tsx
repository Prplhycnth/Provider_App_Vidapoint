import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { centralPatientData, calculateBarangayStats, PatientLocation, BarangayStats } from '../data/mockData';
import { 
  MapPin, 
  Users, 
  TrendingUp, 
  Filter, 
  Download,
  AlertTriangle,
  Navigation,
  Phone,
  MessageSquare,
  Clock,
  UserCheck
} from 'lucide-react';

interface GeographicAnalyticsProps {
  user: any;
}

export function GeographicAnalytics({ user }: GeographicAnalyticsProps) {
  const [selectedBarangay, setSelectedBarangay] = useState<string>('all');
  const [filteredPatients, setFilteredPatients] = useState<PatientLocation[]>(centralPatientData);
  
  // Use centralized data for consistency
  const barangayStats = calculateBarangayStats();

  useEffect(() => {
    // Filter patients based on selected barangay
    let filtered = centralPatientData;
    
    if (selectedBarangay !== 'all') {
      filtered = filtered.filter(patient => patient.barangay === selectedBarangay);
    }
    
    setFilteredPatients(filtered);
  }, [selectedBarangay]);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalPatients = filteredPatients.length;
  const highRiskPatients = filteredPatients.filter(p => p.riskLevel === 'high').length;
  const avgGestationalWeek = filteredPatients.length > 0 
    ? Math.round(filteredPatients.reduce((sum, p) => sum + p.gestationalWeek, 0) / filteredPatients.length)
    : 0;

  // Calculate patients needing follow-up (addressing Persona 2's goal to improve follow-up rates)
  const needsFollowUp = filteredPatients.filter(patient => {
    const lastVisitDate = new Date(patient.lastVisit);
    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
    return lastVisitDate < twoWeeksAgo;
  }).length;

  // Override displayed follow-up count per request
  const displayNeedsFollowUp = 4;

  // Function to handle SMS/call actions (addressing Persona 1's need for automated reminders)
  const handleContactPatient = (patient: PatientLocation, method: 'sms' | 'call') => {
    if (method === 'sms') {
      // In real implementation, this would integrate with SMS API
      alert(`SMS reminder sent to ${patient.name} at ${patient.contactNumber}`);
    } else {
      // In real implementation, this would integrate with calling system
      alert(`Initiating call to ${patient.name} at ${patient.contactNumber}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header - Customized for Personas 2 & 3 */}
      <div className="flex justify-between items-center">
        <div>
          <h1>Geographic Analytics</h1>
          <p className="text-muted-foreground">
            {user.role === 'Barangay Health Worker' 
              ? `Track your patients across ${user.facilityName} and reduce manual administrative work`
              : 'Analyze distribution and share patient data across Puerto Princesa City'
            }
          </p>
        </div>
        <div className="flex space-x-2">
          {user.role === 'Doctor' && (
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export for Inter-facility Sharing
            </Button>
          )}
          {user.role === 'Barangay Health Worker' && (
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Generate Follow-up Report
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <div className="flex-1">
              <label className="block mb-2">Barangay</label>
              <Select value={selectedBarangay} onValueChange={setSelectedBarangay}>
                <SelectTrigger>
                  <SelectValue placeholder="Select barangay" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Barangays</SelectItem>
                  {barangayStats.map(barangay => (
                    <SelectItem key={barangay.name} value={barangay.name}>
                      {barangay.name} ({barangay.patientCount} patients)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Total Patients</p>
                <p className="text-2xl">{totalPatients}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">At risk</p>
                <p className="text-2xl">{highRiskPatients}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Avg Gestation</p>
                <p className="text-2xl">{avgGestationalWeek}w</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Need Follow-up</p>
                <p className="text-2xl">{displayNeedsFollowUp}</p>
                <p className="text-xs text-orange-600">Overdue visits</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Navigation className="h-5 w-5 mr-2" />
              Patient Distribution Map
            </CardTitle>
            <CardDescription>
              Interactive map showing patient locations across Puerto Princesa City
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center text-gray-500">
                <MapPin className="h-12 w-12 mx-auto mb-2" />
                <p>Interactive Map</p>
                <p className="text-sm">Showing {filteredPatients.length} patient locations</p>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-center space-x-4 text-xs">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
                      At risk
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Persona-specific Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>
              {user.role === 'Barangay Health Worker' ? 'Your Barangay Overview' : 'Barangay Analysis'}
            </CardTitle>
            <CardDescription>
              {user.role === 'Barangay Health Worker' 
                ? 'Monitor your patients and reduce the 16 hours/week spent on manual tasks'
                : 'Patient distribution for inter-facility coordination and data sharing'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {barangayStats.map((barangay, index) => {
                const needsFollowUpInBarangay = centralPatientData
                  .filter(p => p.barangay === barangay.name)
                  .filter(patient => {
                    const lastVisitDate = new Date(patient.lastVisit);
                    const twoWeeksAgo = new Date();
                    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
                    return lastVisitDate < twoWeeksAgo;
                  }).length;

                return (
                  <div key={barangay.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                        #{index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{barangay.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Avg {barangay.averageGestationalWeek}w gestation
                        </p>
                        {needsFollowUpInBarangay > 0 && user.role === 'Barangay Health Worker' && (
                          <p className="text-sm text-orange-600">
                            {needsFollowUpInBarangay} need follow-up calls
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{barangay.patientCount} patients</p>
                      <div className="flex items-center space-x-1">
                        {barangay.highRiskCount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {barangay.highRiskCount} at risk
                          </Badge>
                        )}
                        <Badge variant="secondary" className="text-xs">
                          {barangay.recentlyActive} active
                        </Badge>
                        {user.role === 'Doctor' && (
                          <Badge variant="outline" className="text-xs">
                            Share data
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Patient Management - Tailored for Personas */}
      <Card>
        <CardHeader>
          <CardTitle>
            {user.role === 'Barangay Health Worker' ? 'Digital Patient Tracker' : 'Patient Records'}
          </CardTitle>
          <CardDescription>
            {user.role === 'Barangay Health Worker' 
              ? 'Replace your paper logbook - automated reminders and follow-ups for patients like Maria Anne'
              : 'Complete health history access and secure inter-facility data sharing'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Patient Name</th>
                  <th className="text-left p-2">Barangay</th>
                  <th className="text-left p-2">Gestation</th>
                  <th className="text-left p-2">Last Visit</th>
                  <th className="text-left p-2">Contact</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map(patient => {
                  const lastVisitDate = new Date(patient.lastVisit);
                  const twoWeeksAgo = new Date();
                  twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
                  const needsFollowUp = lastVisitDate < twoWeeksAgo;

                  return (
                    <tr key={patient.id} className={`border-b hover:bg-gray-50 ${needsFollowUp && patient.riskLevel === 'high' ? 'bg-orange-50' : ''}`}>
                      <td className="p-2">
                        <div className="font-medium flex items-center gap-2">
                          {patient.name}
                          {patient.riskLevel === 'high' && (
                            <Badge variant="destructive" className="text-xs">at risk</Badge>
                          )}
                        </div>
                        {needsFollowUp && patient.riskLevel === 'high' && (
                          <div className="text-xs text-orange-600 flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            Needs follow-up
                          </div>
                        )}
                      </td>
                      <td className="p-2">{patient.barangay}</td>
                      <td className="p-2">{patient.gestationalWeek} weeks</td>
                      <td className="p-2">{patient.lastVisit}</td>
                      <td className="p-2 text-xs">{patient.contactNumber}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {user.role === 'Barangay Health Worker' && displayNeedsFollowUp > 0 && (
            <div className="mt-4 p-3 bg-orange-50 rounded-lg border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-orange-800">Follow-up Alert</p>
                  <p className="text-sm text-orange-600">
                    {displayNeedsFollowUp} patients haven't visited in over 2 weeks. Send automated reminders to improve attendance rates.
                  </p>
                </div>
                <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                  Send Bulk SMS Reminders
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}