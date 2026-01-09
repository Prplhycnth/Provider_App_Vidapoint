import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { User, LogOut, Bug, Shield, Mail, Phone, MapPin, Building, Stethoscope, Award } from 'lucide-react';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: any;
  onLogout: () => void;
}

function BugReportForm({ onClose, user }: { onClose: () => void; user: any }) {
  const [formData, setFormData] = useState({
    category: '',
    severity: 'medium',
    title: '',
    description: '',
    stepsToReproduce: '',
    expectedBehavior: '',
    actualBehavior: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.category && formData.title && formData.description) {
      console.log('Bug report submitted:', {
        ...formData,
        reportedBy: user.name,
        facilityName: user.facilityName,
        timestamp: new Date().toISOString()
      });
      alert('Thank you for reporting this bug! Our team will review it shortly and work on a fix.');
      onClose();
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          Your feedback helps us improve VidaPoint. Please provide as much detail as possible about the issue you encountered.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="category">Bug Category *</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="inter_facility_portal">Inter-Facility Portal</SelectItem>
              <SelectItem value="patient_management">Patient Management</SelectItem>
              <SelectItem value="appointment_scheduling">Appointment Scheduling</SelectItem>
              <SelectItem value="attendance_logbook">Attendance Logbook</SelectItem>
              <SelectItem value="reports">Reports & Analytics</SelectItem>
              <SelectItem value="user_interface">User Interface</SelectItem>
              <SelectItem value="performance">Performance Issue</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="severity">Severity Level</Label>
          <Select value={formData.severity} onValueChange={(value) => setFormData(prev => ({ ...prev, severity: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low - Minor inconvenience</SelectItem>
              <SelectItem value="medium">Medium - Affects workflow</SelectItem>
              <SelectItem value="high">High - Major functionality broken</SelectItem>
              <SelectItem value="critical">Critical - System unusable</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="title">Bug Title *</Label>
        <Input 
          id="title"
          type="text"
          placeholder="Brief description of the issue"
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
        />
      </div>

      <div>
        <Label htmlFor="description">Detailed Description *</Label>
        <Textarea 
          id="description" 
          placeholder="Describe what happened in detail..."
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          rows={4}
        />
      </div>

      <div>
        <Label htmlFor="stepsToReproduce">Steps to Reproduce</Label>
        <Textarea 
          id="stepsToReproduce" 
          placeholder="1. Go to... 2. Click on... 3. Enter..."
          value={formData.stepsToReproduce}
          onChange={(e) => setFormData(prev => ({ ...prev, stepsToReproduce: e.target.value }))}
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="expectedBehavior">Expected Behavior</Label>
          <Textarea 
            id="expectedBehavior" 
            placeholder="What should have happened?"
            value={formData.expectedBehavior}
            onChange={(e) => setFormData(prev => ({ ...prev, expectedBehavior: e.target.value }))}
            rows={2}
          />
        </div>
        <div>
          <Label htmlFor="actualBehavior">Actual Behavior</Label>
          <Textarea 
            id="actualBehavior" 
            placeholder="What actually happened?"
            value={formData.actualBehavior}
            onChange={(e) => setFormData(prev => ({ ...prev, actualBehavior: e.target.value }))}
            rows={2}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button 
          type="submit"
          disabled={!formData.category || !formData.title || !formData.description}
        >
          <Bug className="h-4 w-4 mr-2" />
          Submit Bug Report
        </Button>
      </div>
    </form>
  );
}

export function SettingsDialog({ open, onOpenChange, user, onLogout }: SettingsDialogProps) {
  const [showBugReport, setShowBugReport] = useState(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Settings
          </DialogTitle>
          <DialogDescription>
            Manage your profile and account settings
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
                <CardDescription>
                  Your account information from registration
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600">Full Name</Label>
                    <p className="font-medium">{user.fullName || user.name}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600">Email Address</Label>
                    <p className="font-medium flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      {user.email || 'Not provided'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600">Mobile Number</Label>
                    <p className="font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      {user.mobileNumber || 'Not provided'}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600">Date of Birth</Label>
                    <p className="font-medium">{user.dateOfBirth || 'Not provided'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600">Gender</Label>
                    <p className="font-medium capitalize">{user.gender || 'Not provided'}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600">Contact Number</Label>
                    <p className="font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      {user.phoneNumber || 'Not provided'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5" />
                  Professional Credentials
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600">PRC License Number</Label>
                    <p className="font-medium flex items-center gap-2">
                      <Shield className="h-4 w-4 text-gray-500" />
                      {user.licenseNumber || 'Not provided'}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600">Specialty</Label>
                    <p className="font-medium flex items-center gap-2">
                      <Award className="h-4 w-4 text-gray-500" />
                      {user.specialty || user.role}
                    </p>
                  </div>
                </div>

                <div>
                  <Label className="text-sm text-gray-600">Years of Practice</Label>
                  <p className="font-medium">{user.yearsOfPractice || 'Not provided'}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Facility Affiliation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600">Facility Type</Label>
                    <p className="font-medium capitalize">{user.facilityType || 'Not provided'}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600">Facility Name</Label>
                    <p className="font-medium">{user.facilityName}</p>
                  </div>
                </div>

                <div>
                  <Label className="text-sm text-gray-600">Facility Address</Label>
                  <p className="font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    {user.facilityAddress || 'Not provided'}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Separator />

            <div className="flex justify-between items-center pt-2">
              <div>
                <p className="text-sm text-gray-600">Need to update your information?</p>
                <p className="text-xs text-gray-500">Contact your system administrator</p>
              </div>
              <Button 
                variant="destructive" 
                onClick={() => {
                  if (confirm('Are you sure you want to logout?')) {
                    onLogout();
                    onOpenChange(false);
                  }
                }}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-4">
            {showBugReport ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bug className="h-5 w-5" />
                    Report a Bug
                  </CardTitle>
                  <CardDescription>
                    Help us improve VidaPoint by reporting any issues you encounter
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <BugReportForm 
                    onClose={() => setShowBugReport(false)} 
                    user={user} 
                  />
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Support & Help</CardTitle>
                  <CardDescription>
                    Get assistance with VidaPoint
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start h-auto p-4"
                      onClick={() => setShowBugReport(true)}
                    >
                      <div className="flex items-start gap-3 text-left">
                        <Bug className="h-5 w-5 mt-1 text-red-600" />
                        <div>
                          <p className="font-medium">Report a Bug</p>
                          <p className="text-sm text-gray-600">
                            Found an issue? Let us know so we can fix it
                          </p>
                        </div>
                      </div>
                    </Button>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 mt-1 text-blue-600" />
                        <div>
                          <p className="font-medium">Contact Support</p>
                          <p className="text-sm text-gray-600 mb-2">
                            Need help? Reach out to our support team
                          </p>
                          <p className="text-sm text-blue-600">support@vidapoint.ph</p>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <Shield className="h-5 w-5 mt-1 text-green-600" />
                        <div>
                          <p className="font-medium">System Version</p>
                          <p className="text-sm text-gray-600">
                            VidaPoint v1.0.0 (September - December 2025)
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Elective 3 Academic Project
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
