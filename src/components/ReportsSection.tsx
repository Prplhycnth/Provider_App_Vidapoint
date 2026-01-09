import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { calculateDashboardStats, calculateTrimesterDistribution, calculateRiskDistribution, calculateBarangayStats } from '../data/mockData';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  FileText, 
  Download, 
  TrendingUp, 
  Users, 
  Calendar, 
  AlertTriangle,
  MapPin,
  Target,
  CheckCircle
} from 'lucide-react';

interface ReportsSectionProps {
  user: any;
}

export function ReportsSection({ user }: ReportsSectionProps) {
  const [reportPeriod, setReportPeriod] = useState('monthly');
  const [reportType, setReportType] = useState('anc-coverage');

  // Mock data for different report types
  const ancCoverageData = [
    { month: 'Jan 2024', coverage: 85, target: 90 },
    { month: 'Feb 2024', coverage: 87, target: 90 },
    { month: 'Mar 2024', coverage: 83, target: 90 },
    { month: 'Apr 2024', coverage: 89, target: 90 },
    { month: 'May 2024', coverage: 91, target: 90 },
    { month: 'Jun 2024', coverage: 88, target: 90 },
    { month: 'Jul 2024', coverage: 92, target: 90 },
    { month: 'Aug 2024', coverage: 90, target: 90 },
    { month: 'Sep 2024', coverage: 94, target: 90 }
  ];

  // Use centralized data for consistency
  const dashboardStats = calculateDashboardStats(user.facilityType);
  const trimesterDistribution = calculateTrimesterDistribution();
  const riskLevelData = calculateRiskDistribution();
  const barangayStats = calculateBarangayStats();

  const appointmentStatusData = [
    { month: 'Jan', completed: 45, missed: 8, rescheduled: 5 },
    { month: 'Feb', completed: 52, missed: 6, rescheduled: 7 },
    { month: 'Mar', completed: 48, missed: 9, rescheduled: 4 },
    { month: 'Apr', completed: 56, missed: 5, rescheduled: 6 },
    { month: 'May', completed: 61, missed: 7, rescheduled: 8 },
    { month: 'Jun', completed: 58, missed: 4, rescheduled: 5 },
    { month: 'Jul', completed: 63, missed: 6, rescheduled: 7 },
    { month: 'Aug', completed: 59, missed: 8, rescheduled: 6 },
    { month: 'Sep', completed: 67, missed: 3, rescheduled: 9 }
  ];

  const generateReportSummary = () => {
    return {
      totalPatients: dashboardStats.totalPatients,
      totalVisits: 7,
      averageCoverage: dashboardStats.ancCoverage,
      missedAppointments: dashboardStats.missedAppointments,
      improvementRate: 8.5
    };
  };

  const summary = generateReportSummary();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
          <p className="text-gray-600">ANC coverage, patient summaries, and compliance monitoring</p>
        </div>
        <div className="flex gap-3">
          <Select value={reportPeriod} onValueChange={setReportPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalPatients}</div>
            <p className="text-xs text-muted-foreground">
              Active pregnancies tracked
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ANC Coverage</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.averageCoverage}%</div>
            <p className="text-xs text-green-600">
              +{summary.improvementRate}% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Visits</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalVisits}</div>
            <p className="text-xs text-muted-foreground">
              Prenatal visits completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Missed Appointments</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{summary.missedAppointments}</div>
            <p className="text-xs text-muted-foreground">
              Requiring follow-up
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ANC Coverage Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              ANC Coverage Trend
            </CardTitle>
            <CardDescription>
              Monthly coverage vs target (90% goal)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ancCoverageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" angle={-45} textAnchor="end" height={60} />
                <YAxis domain={[70, 100]} />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="coverage" 
                  stroke="#2563eb" 
                  strokeWidth={2} 
                  name="Actual Coverage %" 
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="#dc2626" 
                  strokeWidth={2} 
                  strokeDasharray="5 5" 
                  name="Target %" 
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Appointment Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Appointment Status Trends
            </CardTitle>
            <CardDescription>
              Monthly appointment completion rates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={appointmentStatusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" stackId="a" fill="#22c55e" name="Completed" />
                <Bar dataKey="rescheduled" stackId="a" fill="#f59e0b" name="Rescheduled" />
                <Bar dataKey="missed" stackId="a" fill="#ef4444" name="Missed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Trimester Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Distribution by Trimester</CardTitle>
            <CardDescription>
              Current breakdown of patients by pregnancy stage
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={trimesterDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {trimesterDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Risk Level Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Level Distribution</CardTitle>
            <CardDescription>
              Patient risk assessment breakdown
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={riskLevelData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {riskLevelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Barangay Performance Table */}
      {user.facilityType === 'bhw' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Barangay Performance Comparison
            </CardTitle>
            <CardDescription>
              ANC coverage and patient management across barangays
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {barangayStats.map((barangay) => (
                <div key={barangay.name} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-semibold">{barangay.name}</h4>
                    <p className="text-sm text-gray-600">{barangay.patientCount} active patients</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold">{barangay.ancCoverage}%</div>
                      <div className="text-xs text-gray-500">ANC Coverage</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-orange-600">{barangay.missedAppointments}</div>
                      <div className="text-xs text-gray-500">Missed Appts</div>
                    </div>
                    <Badge 
                      className={barangay.ancCoverage >= 90 ? 'bg-green-100 text-green-800' : 
                               barangay.ancCoverage >= 85 ? 'bg-yellow-100 text-yellow-800' : 
                               'bg-red-100 text-red-800'}
                    >
                      {barangay.ancCoverage >= 90 ? 'Excellent' : 
                       barangay.ancCoverage >= 85 ? 'Good' : 'Needs Improvement'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Report Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Generate Custom Reports
          </CardTitle>
          <CardDescription>
            Create detailed reports for stakeholders and health authorities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
              <CheckCircle className="h-6 w-6 mb-2" />
              <span>ANC Compliance Report</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
              <Users className="h-6 w-6 mb-2" />
              <span>Patient Summary Report</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
              <MapPin className="h-6 w-6 mb-2" />
              <span>Geographic Coverage Report</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}