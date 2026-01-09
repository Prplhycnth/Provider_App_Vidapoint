import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ScrollArea } from './ui/scroll-area';
import { getSharedRecords, getRecordsSharedByFacility, getRecordsSharedWithFacility, getExpiringRecords, centralPatientData, getPatientById } from '../data/mockData';
import { PatientConsentDialog } from './PatientConsentDialog';
import { 
  Share2, 
  Send, 
  Eye, 
  Download, 
  Upload, 
  Building, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  CheckCircle,
  Clock,
  ArrowRight,
  Phone,
  MapPin,
  Signature,
  Shield,
  Inbox
} from 'lucide-react';

interface InterFacilityPortalProps {
  user: any;
}

// Helper Functions
function ShareRecordForm({ 
  onClose, 
  facilities, 
  onFormSubmit 
}: { 
  onClose: () => void; 
  facilities: any[]; 
  onFormSubmit: (data: any) => void; 
}) {
  const [formData, setFormData] = useState({
    patient: '',
    facility: '',
    senderName: '',
    recipientName: '',
    purpose: '',
    duration: '',
    notes: '',
    consentMethod: 'app_notification_sms'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.patient && formData.facility && formData.purpose) {
      onFormSubmit(formData);
      onClose();
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="patient">Patient Name</Label>
          <Select value={formData.patient} onValueChange={(value) => setFormData(prev => ({ ...prev, patient: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select patient" />
            </SelectTrigger>
            <SelectContent>
              {centralPatientData.map((patient) => (
                <SelectItem key={patient.id} value={patient.name}>
                  {patient.name} ({patient.gestationalWeek} weeks)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="facility">Send to Facility</Label>
          <Select value={formData.facility} onValueChange={(value) => setFormData(prev => ({ ...prev, facility: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Choose facility" />
            </SelectTrigger>
            <SelectContent>
              {facilities.map((facility) => (
                <SelectItem key={facility.id} value={facility.name}>
                  {facility.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="senderName">Person Sending the Record *</Label>
          <Input 
            id="senderName"
            type="text"
            placeholder="Enter sender's full name"
            value={formData.senderName}
            onChange={(e) => setFormData(prev => ({ ...prev, senderName: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="recipientName">Person Receiving the Record *</Label>
          <Input 
            id="recipientName"
            type="text"
            placeholder="Enter recipient's full name"
            value={formData.recipientName}
            onChange={(e) => setFormData(prev => ({ ...prev, recipientName: e.target.value }))}
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="purpose">Purpose of Sending</Label>
        <Select value={formData.purpose} onValueChange={(value) => setFormData(prev => ({ ...prev, purpose: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Select purpose" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Specialist Referral">Specialist Referral</SelectItem>
            <SelectItem value="Second Opinion">Second Opinion</SelectItem>
            <SelectItem value="Emergency Care">Emergency Care</SelectItem>
            <SelectItem value="Follow-up Care">Follow-up Care</SelectItem>
            <SelectItem value="Patient Transfer">Patient Transfer</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label htmlFor="duration">Access Duration</Label>
        <Select value={formData.duration} onValueChange={(value) => setFormData(prev => ({ ...prev, duration: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Select duration" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="24h">24 Hours</SelectItem>
            <SelectItem value="7d">7 Days</SelectItem>
            <SelectItem value="30d">30 Days</SelectItem>
            <SelectItem value="90d">90 Days</SelectItem>
            <SelectItem value="permanent">Permanent</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea 
          id="notes" 
          placeholder="Any specific instructions or information..." 
          value={formData.notes}
          onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
        />
      </div>

      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Shield className="h-5 w-5" />
            Patient Consent Method
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-sm text-blue-700 mb-3">
              Patient consent is required before sharing medical records.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="app_notification_sms_share"
                  name="consentMethod"
                  value="app_notification_sms"
                  checked={formData.consentMethod === 'app_notification_sms'}
                  onChange={(e) => setFormData(prev => ({ ...prev, consentMethod: e.target.value }))}
                  className="w-4 h-4 text-blue-600"
                />
                <Label htmlFor="app_notification_sms_share" className="text-sm text-blue-800">
                  App Notification + SMS (Recommended)
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button 
          type="submit"
          disabled={!formData.patient || !formData.facility || !formData.senderName || !formData.recipientName || !formData.purpose}
        >
          <Share2 className="h-4 w-4 mr-1" />
          Obtain Patient Consent
        </Button>
      </div>
    </form>
  );
}

function RequestRecordForm({ 
  onClose, 
  facilities, 
  requestingFacility 
}: { 
  onClose: () => void; 
  facilities: any[]; 
  requestingFacility: string; 
}) {
  const [formData, setFormData] = useState({
    patient: '',
    targetFacility: '',
    requestedBy: '',
    requestingFrom: '',
    purpose: '',
    urgency: 'normal',
    specificRecords: '',
    justification: '',
    consentMethod: 'app_notification_sms'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.patient && formData.targetFacility && formData.requestedBy && formData.requestingFrom && formData.purpose) {
      console.log('Submitting request:', formData);
      console.log('Patient consent will be obtained via:', formData.consentMethod);
      
      alert(`Request submitted successfully! Patient will be notified via ${formData.consentMethod.replace('_', ' ')} to provide consent.`);
      onClose();
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="patient">Patient Name</Label>
          <Select value={formData.patient} onValueChange={(value) => setFormData(prev => ({ ...prev, patient: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select patient" />
            </SelectTrigger>
            <SelectContent>
              {centralPatientData.map((patient) => (
                <SelectItem key={patient.id} value={patient.name}>
                  {patient.name} ({patient.gestationalWeek} weeks)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="targetFacility">Request From Facility</Label>
          <Select value={formData.targetFacility} onValueChange={(value) => setFormData(prev => ({ ...prev, targetFacility: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Choose facility" />
            </SelectTrigger>
            <SelectContent>
              {facilities.map((facility) => (
                <SelectItem key={facility.id} value={facility.name}>
                  {facility.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="requestedBy">Who is Requesting? *</Label>
          <Input 
            id="requestedBy"
            type="text"
            placeholder="Enter name of person requesting"
            value={formData.requestedBy}
            onChange={(e) => setFormData(prev => ({ ...prev, requestedBy: e.target.value }))}
          />
          <p className="text-xs text-gray-500 mt-1">Full name of the healthcare provider making the request</p>
        </div>
        <div>
          <Label htmlFor="requestingFrom">Who are we Requesting From? *</Label>
          <Input 
            id="requestingFrom"
            type="text"
            placeholder="Enter name of person to contact"
            value={formData.requestingFrom}
            onChange={(e) => setFormData(prev => ({ ...prev, requestingFrom: e.target.value }))}
          />
          <p className="text-xs text-gray-500 mt-1">Name of the contact person at the target facility</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="purpose">Purpose of Request</Label>
          <Select value={formData.purpose} onValueChange={(value) => setFormData(prev => ({ ...prev, purpose: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select purpose" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Previous ultrasound records">Previous Ultrasound Records</SelectItem>
              <SelectItem value="Lab results review">Lab Results Review</SelectItem>
              <SelectItem value="Specialist consultation notes">Specialist Consultation Notes</SelectItem>
              <SelectItem value="Emergency medical history">Emergency Medical History</SelectItem>
              <SelectItem value="Previous pregnancy records">Previous Pregnancy Records</SelectItem>
              <SelectItem value="High-risk assessment data">High-risk Assessment Data</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="urgency">Urgency Level</Label>
          <Select value={formData.urgency} onValueChange={(value) => setFormData(prev => ({ ...prev, urgency: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select urgency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low Priority</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div>
        <Label htmlFor="specificRecords">Specific Records Needed</Label>
        <Textarea 
          id="specificRecords" 
          placeholder="Specify which records, tests, or information you need..."
          value={formData.specificRecords}
          onChange={(e) => setFormData(prev => ({ ...prev, specificRecords: e.target.value }))}
        />
      </div>
      
      <div>
        <Label htmlFor="justification">Medical Justification</Label>
        <Textarea 
          id="justification" 
          placeholder="Explain why these records are needed for patient care..."
          value={formData.justification}
          onChange={(e) => setFormData(prev => ({ ...prev, justification: e.target.value }))}
        />
      </div>

      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Shield className="h-5 w-5" />
            Patient Consent Method
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-sm text-blue-700 mb-3">
              Patient consent is required before sharing medical records.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="app_notification_sms"
                  name="consentMethod"
                  value="app_notification_sms"
                  checked={formData.consentMethod === 'app_notification_sms'}
                  onChange={(e) => setFormData(prev => ({ ...prev, consentMethod: e.target.value }))}
                  className="w-4 h-4 text-blue-600"
                />
                <Label htmlFor="app_notification_sms" className="text-sm text-blue-800">
                  App Notification + SMS (Recommended)
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button 
          type="submit"
          disabled={!formData.patient || !formData.targetFacility || !formData.requestedBy || !formData.requestingFrom || !formData.purpose}
        >
          <Send className="h-4 w-4 mr-1" />
          Submit Request & Notify Patient
        </Button>
      </div>
    </form>
  );
}

export function InterFacilityPortal({ user }: InterFacilityPortalProps) {
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showRequestDialog, setShowRequestDialog] = useState(false);
  const [showRecordDetails, setShowRecordDetails] = useState(false);
  const [showRequestDetails, setShowRequestDetails] = useState(false);
  const [showConsentDialog, setShowConsentDialog] = useState(false);
  const [showFacilityDetails, setShowFacilityDetails] = useState(false);
  const [showOutgoingDetails, setShowOutgoingDetails] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [selectedOutgoingRequest, setSelectedOutgoingRequest] = useState(null);
  const [shareFormData, setShareFormData] = useState({
    patient: '',
    facility: '',
    purpose: ''
  });

  // Use centralized data for consistency
  const sharedRecords = getSharedRecords();
  const recordsSharedBy = getRecordsSharedByFacility(user.facilityName);
  const recordsSharedWith = getRecordsSharedWithFacility(user.facilityName);
  const expiringRecords = getExpiringRecords();

  // Mock data for additional functionality (can be moved to centralized data later)
  const incomingRequests = [
    {
      id: 1,
      patient: 'Sofia Martinez',
      requestedBy: 'Bancao-bancao Health Center',
      requestedOn: '2024-09-28',
      purpose: 'Lab results review',
      status: 'pending',
      gestationalAge: '16 weeks',
      urgency: 'normal',
      patientConsentStatus: 'not_obtained',
      consentEvidence: null
    },
    {
      id: 2,
      patient: 'Elena Fernandez',
      requestedBy: 'Dr. Rivera Clinic',
      requestedOn: '2024-09-27',
      purpose: 'Previous ultrasound records',
      status: 'consent_obtained',
      gestationalAge: '20 weeks',
      urgency: 'urgent',
      patientConsentStatus: 'obtained',
      consentEvidence: {
        consentDate: '2024-09-27',
        signatureHash: 'SHA256:a1b2c3d4e5f6...',
        witnessName: 'Dr. Maria Santos',
        ipAddress: '192.168.1.100',
        timestamp: '2024-09-27T14:30:00Z',
        method: 'digital_signature'
      }
    }
  ];

  const outgoingRequests = [
    {
      id: 1,
      patient: 'Anna Marie Cruz',
      requestedFrom: 'Puerto Princesa General Hospital',
      requestedOn: '2024-09-29',
      purpose: 'Previous ultrasound records for high-risk assessment',
      status: 'pending',
      gestationalAge: '28 weeks',
      urgency: 'urgent',
      patientConsentStatus: 'pending',
      lastActivity: '2024-09-29',
      requestedBy: 'Dr. Julian Montes',
      specificRecords: 'Previous ultrasound scans, lab results from first trimester, and any imaging reports',
      justification: 'Patient is presenting with complications that require review of prior medical history for comprehensive high-risk assessment'
    }
  ];

  const connectedFacilities = [
    { id: 1, name: 'Puerto Princesa General Hospital', type: 'Hospital', status: 'Active', distance: '2.5 km' },
    { id: 2, name: 'Montes Medical Clinic', type: 'Private Clinic', status: 'Active', distance: '1.2 km' },
    { id: 3, name: 'Bancao-bancao Health Center', type: 'Health Center', status: 'Active', distance: '8.5 km' },
    { id: 4, name: 'Adventist Hospital Palawan', type: 'Hospital', status: 'Active', distance: '15.2 km' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      case 'revoked': return 'bg-gray-100 text-gray-800';
      case 'consent_obtained': return 'bg-blue-100 text-blue-800';
      case 'approved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'normal': return 'bg-blue-100 text-blue-800';
      case 'low': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleFormSubmit = (formData: any) => {
    const patient = centralPatientData.find(p => p.name === formData.patient);
    if (patient) {
      setSelectedPatient(patient);
      setShareFormData(formData);
      setShowConsentDialog(true);
    }
  };

  const handleUpdateRecord = (record: any) => {
    setSelectedRecord(record);
    setShowRecordDetails(true);
  };

  const handleReviewRequest = (request: any) => {
    setSelectedRequest(request);
    setShowRequestDetails(true);
  };

  const handleConsentGiven = (consentData: any) => {
    console.log('Patient consent received:', consentData);
    
    // Update the request status if we're processing an incoming request
    if (selectedRequest) {
      // In a real app, you would update the backend here
      console.log('Updating request status to approved with consent');
    }
    
    // Show success message
    alert(`Request submitted successfully! Patient will be notified via ${consentData.method.replace('_', ' ')} to provide consent.`);
    
    // Close all dialogs
    setShowShareDialog(false);
    setShowConsentDialog(false);
    setShowRequestDetails(false);
    
    // Reset selected items
    setSelectedRequest(null);
    setSelectedPatient(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Inter-Facility Data Sending Portal</h2>
          <p className="text-gray-600">Secure coordination and data sharing with other healthcare providers</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Request Patient Record
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Request Patient Record</DialogTitle>
                <DialogDescription>
                  Request access to patient information from another healthcare facility
                </DialogDescription>
              </DialogHeader>
              <RequestRecordForm 
                onClose={() => setShowRequestDialog(false)} 
                facilities={connectedFacilities}
                requestingFacility={user.facilityName}
              />
            </DialogContent>
          </Dialog>
          
          <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
            <DialogTrigger asChild>
              <Button>
                <Share2 className="h-4 w-4 mr-2" />
                Send Patient Record
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Send Patient Record</DialogTitle>
                <DialogDescription>
                  Share patient information with another healthcare facility
                </DialogDescription>
              </DialogHeader>
              <ShareRecordForm 
                onClose={() => setShowShareDialog(false)} 
                facilities={connectedFacilities}
                onFormSubmit={handleFormSubmit}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="shared" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="shared">
            Sent Records ({sharedRecords.length})
          </TabsTrigger>
          <TabsTrigger value="received">
            Received Records ({recordsSharedWith.length})
          </TabsTrigger>
          <TabsTrigger value="requests">
            Incoming Requests ({incomingRequests.filter(r => r.patientConsentStatus === 'obtained').length})
          </TabsTrigger>
          <TabsTrigger value="outgoing">
            Outgoing Requests ({outgoingRequests.filter(r => r.status === 'pending').length})
          </TabsTrigger>
          <TabsTrigger value="facilities">
            Connected Facilities ({connectedFacilities.length})
          </TabsTrigger>
        </TabsList>

        {/* Sent Records (Outbound) */}
        <TabsContent value="shared" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share2 className="h-5 w-5" />
                Active Sent Records
              </CardTitle>
              <CardDescription>
                Patient records you've sent with other facilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recordsSharedBy.map((record) => (
                  <div key={record.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{record.patient}</h3>
                          <Badge className={getStatusColor(record.status)}>
                            {record.status}
                          </Badge>
                          {record.expiryDate && (
                            <Badge variant="outline" className="text-orange-600 border-orange-300">
                              <Clock className="h-3 w-3 mr-1" />
                              Expires: {record.expiryDate}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            <span>Sent to: {record.sharedWith}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Sent on: {record.dateShared}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            <span>Purpose: {record.purpose}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>For Patient: {record.patient} ({record.gestationalAge})</span>
                          </div>
                          {record.senderName && (
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              <span>Sent by: {record.senderName}</span>
                            </div>
                          )}
                          {record.recipientName && (
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              <span>Received by: {record.recipientName}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleUpdateRecord(record)}>
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="outline">
                              <ArrowRight className="h-4 w-4 mr-1" />
                              Update Access
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Update Access Permissions</DialogTitle>
                              <DialogDescription>
                                Modify access duration or revoke access for {record.patient}
                              </DialogDescription>
                            </DialogHeader>
                            <UpdateAccessForm 
                              record={record}
                              onClose={() => {}}
                            />
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Received Records (Inbound) */}
        <TabsContent value="received" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Inbox className="h-5 w-5" />
                Received Patient Records
              </CardTitle>
              <CardDescription>
                Patient records shared with your facility from other healthcare providers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recordsSharedWith.length > 0 ? (
                  recordsSharedWith.map((record) => (
                    <div key={record.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">{record.patient}</h3>
                            <Badge className={getStatusColor(record.status)}>
                              {record.status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Building className="h-4 w-4" />
                              <span><strong>From:</strong> {record.sharedBy}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              <span><strong>Received on:</strong> {record.dateShared}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4" />
                              <span><strong>Purpose:</strong> {record.purpose}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              <span><strong>For Patient:</strong> {record.patient}</span>
                            </div>
                            {record.senderName && (
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                <span><strong>Sent by:</strong> {record.senderName}</span>
                              </div>
                            )}
                            {record.recipientName && (
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                <span><strong>Received by:</strong> {record.recipientName}</span>
                              </div>
                            )}
                            {record.requestedBy && (
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                <span><strong>Requested by:</strong> {record.requestedBy}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span><strong>Access Level:</strong> {record.accessLevel}</span>
                            </div>
                          </div>

                          <div className="mt-3 p-3 bg-blue-50 rounded-md border border-blue-200">
                            <p className="text-sm text-blue-800">
                              <strong>What:</strong> Medical records for {record.patient} ({record.gestationalAge})<br/>
                              <strong>Who:</strong> Shared by {record.senderName || record.sharedBy}<br/>
                              <strong>When:</strong> {record.dateShared}<br/>
                              <strong>Why:</strong> {record.purpose}<br/>
                              <strong>For Whom:</strong> Patient care of {record.patient}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleUpdateRecord(record)}>
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Inbox className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p>No records received from other facilities</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Incoming Requests */}
        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Incoming requests
              </CardTitle>
              <CardDescription>
                Patient record requests from other facilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {incomingRequests.filter(r => r.patientConsentStatus === 'obtained').map((request) => (
                  <div key={request.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{request.patient}</h3>
                          <Badge className={getStatusColor(request.status)}>
                            {request.status}
                          </Badge>
                          <Badge className={getUrgencyColor(request.urgency)} variant="outline">
                            {request.urgency}
                          </Badge>
                          {request.patientConsentStatus === 'obtained' && (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Consent Obtained
                            </Badge>
                          )}
                          {request.patientConsentStatus === 'not_obtained' && (
                            <Badge className="bg-yellow-100 text-yellow-800">
                              <AlertCircle className="h-3 w-3 mr-1" />
                              Consent Required
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            <span>Requested by: {request.requestedBy}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Requested on: {request.requestedOn}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            <span>Purpose: {request.purpose}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>Gestational Age: {request.gestationalAge}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        {request.patientConsentStatus === 'obtained' ? (
                          <Button 
                            size="sm" 
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => {
                              console.log('Approving request and sharing data for:', request.patient);
                              alert(`Data shared successfully for ${request.patient} with ${request.requestedBy}!`);
                            }}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve & Share Data
                          </Button>
                        ) : (
                          <Button 
                            size="sm" 
                            className="bg-blue-600 hover:bg-blue-700"
                            onClick={() => {
                              const patient = centralPatientData.find(p => p.name === request.patient);
                              if (patient) {
                                setSelectedPatient(patient);
                                setShareFormData({
                                  patient: patient.name,
                                  facility: request.requestedBy,
                                  purpose: request.purpose
                                });
                                setShowConsentDialog(true);
                              }
                            }}
                          >
                            <Signature className="h-4 w-4 mr-1" />
                            Obtain Patient Consent
                          </Button>
                        )}
                        <Button variant="outline" size="sm" onClick={() => handleReviewRequest(request)}>
                          <Eye className="h-4 w-4 mr-1" />
                          Review
                          {request.patientConsentStatus === 'obtained' && (
                            <Badge className="ml-2 bg-green-100 text-green-800 text-xs px-1 py-0">
                              ✓
                            </Badge>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Outgoing Requests */}
        <TabsContent value="outgoing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-blue-500" />
                Outgoing Data Requests
              </CardTitle>
              <CardDescription>
                Patient record requests you've sent to other facilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {outgoingRequests.map((request) => (
                  <div key={request.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{request.patient}</h3>
                          <Badge className={getStatusColor(request.status)}>
                            {request.status}
                          </Badge>
                          <Badge className={getUrgencyColor(request.urgency)} variant="outline">
                            {request.urgency}
                          </Badge>
                          {request.patientConsentStatus === 'obtained' && (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Consent Obtained
                            </Badge>
                          )}
                          {request.patientConsentStatus === 'pending' && (
                            <Badge className="bg-yellow-100 text-yellow-800">
                              <Clock className="h-3 w-3 mr-1" />
                              Consent Pending
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            <span>Requested from: {request.requestedFrom}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Requested on: {request.requestedOn}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            <span>Purpose: {request.purpose}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>Gestational Age: {request.gestationalAge}</span>
                          </div>
                        </div>
                        
                        <div className="mt-2 text-sm text-gray-500">
                          Last activity: {request.lastActivity}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setSelectedOutgoingRequest(request);
                            setShowOutgoingDetails(true);
                          }}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Connected Facilities */}
        <TabsContent value="facilities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Connected Healthcare Facilities
              </CardTitle>
              <CardDescription>
                Network of healthcare providers for data sharing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {connectedFacilities.map((facility) => (
                  <div key={facility.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{facility.name}</h3>
                        <p className="text-sm text-gray-600">{facility.type}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        {facility.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{facility.distance}</span>
                      </div>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => setSelectedFacility(facility)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Facility Details</DialogTitle>
                              <DialogDescription>
                                Information about {facility.name}
                              </DialogDescription>
                            </DialogHeader>
                            <FacilityDetailsView facility={facility} />
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Record Details Dialog */}
      <Dialog open={showRecordDetails} onOpenChange={setShowRecordDetails}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Record Details</DialogTitle>
            <DialogDescription>
              Detailed view of shared patient record
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-[60vh] pr-4">
            {selectedRecord && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Patient Information</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Patient Name</Label>
                      <p className="text-lg font-semibold">{selectedRecord.patient}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Gestational Age</Label>
                      <p>{selectedRecord.gestationalAge}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Shared With/By</Label>
                      <p>{selectedRecord.facility || selectedRecord.sharedBy}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Date</Label>
                      <p>{selectedRecord.sentOn || selectedRecord.dateShared}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Request Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Purpose</Label>
                        <p>{selectedRecord.purpose}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Status</Label>
                        <Badge className={getStatusColor(selectedRecord.status)}>
                          {selectedRecord.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Sent By</Label>
                        <p>{selectedRecord.senderName || 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Received By</Label>
                        <p>{selectedRecord.recipientName || 'N/A'}</p>
                      </div>
                    </div>
                    {selectedRecord.requestedBy && (
                      <div>
                        <Label className="text-sm font-medium">Requested By</Label>
                        <p>{selectedRecord.requestedBy}</p>
                      </div>
                    )}
                    <div>
                      <Label className="text-sm font-medium">Access Level</Label>
                      <Badge variant="outline">{selectedRecord.accessLevel}</Badge>
                    </div>
                    {selectedRecord.expiryDate && (
                      <div>
                        <Label className="text-sm font-medium">Expiry Date</Label>
                        <p>{selectedRecord.expiryDate}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
                
                {!selectedRecord.sharedBy && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Access Management</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex gap-2">
                        <Button className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Maintain Access
                        </Button>
                        <Button variant="outline" className="text-red-600 hover:text-red-700">
                          <AlertCircle className="h-4 w-4 mr-2" />
                          Revoke Access
                        </Button>
                        <Button variant="outline">
                          <ArrowRight className="h-4 w-4 mr-2" />
                          Extend Duration
                        </Button>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Notes</Label>
                        <Textarea placeholder="Add notes about access management..." className="mt-1" />
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Request Details Dialog */}
      <Dialog open={showRequestDetails} onOpenChange={setShowRequestDetails}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Review Data Request</DialogTitle>
            <DialogDescription>
              Detailed review of incoming patient data request
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-[60vh] pr-4">
            {selectedRequest && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Request Information</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Patient Name</Label>
                      <p className="text-lg font-semibold">{selectedRequest.patient}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Requesting Facility</Label>
                      <p>{selectedRequest.requestedBy}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Request Date</Label>
                      <p>{selectedRequest.requestedOn}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Gestational Age</Label>
                      <p>{selectedRequest.gestationalAge}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Purpose</Label>
                      <p>{selectedRequest.purpose}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Urgency</Label>
                      <Badge className={getUrgencyColor(selectedRequest.urgency)}>
                        {selectedRequest.urgency}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Patient Consent Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedRequest.patientConsentStatus === 'obtained' && selectedRequest.consentEvidence ? (
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <div className="flex items-center gap-2 mb-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <p className="font-medium text-green-800">Patient Consent Obtained</p>
                        </div>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <Label className="text-green-700 font-medium">Consent Date</Label>
                              <p className="text-green-600">{selectedRequest.consentEvidence.consentDate}</p>
                            </div>
                            <div>
                              <Label className="text-green-700 font-medium">Consent Method</Label>
                              <p className="text-green-600 capitalize">{selectedRequest.consentEvidence.method.replace('_', ' ')}</p>
                            </div>
                            <div>
                              <Label className="text-green-700 font-medium">Witness</Label>
                              <p className="text-green-600">{selectedRequest.consentEvidence.witnessName}</p>
                            </div>
                            <div>
                              <Label className="text-green-700 font-medium">Signature Hash</Label>
                              <p className="text-green-600 font-mono text-xs">{selectedRequest.consentEvidence.signatureHash}</p>
                            </div>
                          </div>
                          <div className="pt-2 border-t border-green-200">
                            <Label className="text-green-700 font-medium">Legal Compliance</Label>
                            <p className="text-xs text-green-600 mt-1">
                              ✓ Data Privacy Act of 2012 (RA 10173) compliant<br/>
                              ✓ Digital signature legally binding<br/>
                              ✓ Audit trail maintained
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="h-5 w-5 text-yellow-600" />
                          <p className="font-medium text-yellow-800">Patient Consent Required</p>
                        </div>
                        <p className="text-sm text-yellow-700">
                          Before approving this request, patient consent must be obtained for sharing their health information 
                          in compliance with the Data Privacy Act of 2012.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Request Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      {selectedRequest.patientConsentStatus === 'obtained' ? (
                        <>
                          <Button 
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => {
                              console.log('Approving request with existing consent for:', selectedRequest.patient);
                              alert(`Data successfully shared for ${selectedRequest.patient} with ${selectedRequest.requestedBy}! Access granted based on existing patient consent.`);
                              setShowRequestDetails(false);
                            }}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve & Share Data
                          </Button>
                          <Button variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Download Consent Evidence
                          </Button>
                        </>
                      ) : (
                        <Button 
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => {
                            const patient = centralPatientData.find(p => p.name === selectedRequest.patient);
                            if (patient) {
                              setSelectedPatient(patient);
                              setShareFormData({
                                patient: patient.name,
                                facility: selectedRequest.requestedBy,
                                purpose: selectedRequest.purpose
                              });
                              setShowConsentDialog(true);
                              setShowRequestDetails(false);
                            }
                          }}
                        >
                          <Signature className="h-4 w-4 mr-2" />
                          Obtain Patient Consent
                        </Button>
                      )}
                      <Button variant="outline" className="text-red-600 hover:text-red-700">
                        <AlertCircle className="h-4 w-4 mr-2" />
                        Deny Request
                      </Button>
                      <Button variant="outline">
                        <Phone className="h-4 w-4 mr-2" />
                        Contact Facility
                      </Button>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Response Notes</Label>
                      <Textarea placeholder="Add notes about your decision..." className="mt-1" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Patient Consent Dialog */}
      <PatientConsentDialog
        open={showConsentDialog}
        onOpenChange={setShowConsentDialog}
        patient={selectedPatient}
        targetFacility={shareFormData.facility}
        purpose={shareFormData.purpose}
        onConsentGiven={handleConsentGiven}
        consentMethod="app_notification_sms"
        skipSteps={true}
      />

      {/* Outgoing Request Details Dialog */}
      <Dialog open={showOutgoingDetails} onOpenChange={setShowOutgoingDetails}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Outgoing Request Details</DialogTitle>
            <DialogDescription>
              Detailed view of your data request
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-[60vh] pr-4">
            {selectedOutgoingRequest && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Request Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Patient Name</Label>
                        <p className="text-lg font-semibold">{selectedOutgoingRequest.patient}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Gestational Age</Label>
                        <p>{selectedOutgoingRequest.gestationalAge}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Requested From</Label>
                        <p>{selectedOutgoingRequest.requestedFrom}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Request Date</Label>
                        <p>{selectedOutgoingRequest.requestedOn}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Status</Label>
                        <Badge className={getStatusColor(selectedOutgoingRequest.status)}>
                          {selectedOutgoingRequest.status}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Urgency</Label>
                        <Badge className={getUrgencyColor(selectedOutgoingRequest.urgency)}>
                          {selectedOutgoingRequest.urgency}
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-gray-600">Purpose of Request</Label>
                      <p className="mt-1 text-sm">{selectedOutgoingRequest.purpose}</p>
                    </div>

                    {selectedOutgoingRequest.specificRecords && (
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Specific Records Requested</Label>
                        <p className="mt-1 text-sm text-gray-700">{selectedOutgoingRequest.specificRecords}</p>
                      </div>
                    )}

                    {selectedOutgoingRequest.justification && (
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Medical Justification</Label>
                        <p className="mt-1 text-sm text-gray-700">{selectedOutgoingRequest.justification}</p>
                      </div>
                    )}

                    {selectedOutgoingRequest.requestedBy && (
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Requested By</Label>
                        <p className="mt-1">{selectedOutgoingRequest.requestedBy}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Patient Consent Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedOutgoingRequest.patientConsentStatus === 'obtained' ? (
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <p className="font-medium text-green-800">Patient Consent Obtained</p>
                        </div>
                        {selectedOutgoingRequest.consentDate && (
                          <p className="text-sm text-green-700 mt-2">Consent Date: {selectedOutgoingRequest.consentDate}</p>
                        )}
                      </div>
                    ) : (
                      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                        <div className="flex items-center gap-2">
                          <Clock className="h-5 w-5 text-yellow-600" />
                          <p className="font-medium text-yellow-800">Patient Consent Pending</p>
                        </div>
                        <p className="text-sm text-yellow-700 mt-2">
                          Waiting for patient to provide consent for sharing their health information.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Request Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <span>Request submitted: {selectedOutgoingRequest.requestedOn}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span>Last activity: {selectedOutgoingRequest.lastActivity}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function UpdateAccessForm({ record, onClose }: { record: any; onClose: () => void }) {
  const [formData, setFormData] = useState({
    action: 'maintain',
    duration: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updating access:', formData);
    alert(`Access updated successfully for ${record.patient}!`);
    onClose();
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <Label htmlFor="action">Access Action</Label>
        <Select value={formData.action} onValueChange={(value) => setFormData(prev => ({ ...prev, action: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Select action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="maintain">Maintain Current Access</SelectItem>
            <SelectItem value="extend">Extend Access Duration</SelectItem>
            <SelectItem value="revoke">Revoke Access</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {formData.action === 'extend' && (
        <div>
          <Label htmlFor="duration">New Access Duration</Label>
          <Select value={formData.duration} onValueChange={(value) => setFormData(prev => ({ ...prev, duration: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">24 Hours</SelectItem>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
              <SelectItem value="permanent">Permanent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea 
          id="notes" 
          placeholder="Add notes about this access change..." 
          value={formData.notes}
          onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button 
          type="submit"
          className={formData.action === 'revoke' ? 'bg-red-600 hover:bg-red-700' : ''}
        >
          {formData.action === 'revoke' ? 'Revoke Access' : 'Update Access'}
        </Button>
      </div>
    </form>
  );
}

function FacilityDetailsView({ facility }: { facility: any }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Facility Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-600">Facility Name</Label>
              <p className="text-lg font-semibold">{facility.name}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-600">Facility Type</Label>
              <p>{facility.type}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-600">Connection Status</Label>
              <Badge className="bg-green-100 text-green-800">
                {facility.status}
              </Badge>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-600">Distance</Label>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-500" />
                <p>{facility.distance}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Connection Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-medium text-gray-600">Data Sharing Agreement</Label>
            <p className="text-sm text-gray-700 mt-1">
              Active data sharing agreement established for secure patient record exchange in compliance with RA 10173 (Data Privacy Act of 2012).
            </p>
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-600">Shared Services</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              <Badge variant="outline">Patient Records</Badge>
              <Badge variant="outline">Lab Results</Badge>
              <Badge variant="outline">Imaging Reports</Badge>
              <Badge variant="outline">Consultation Notes</Badge>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-600">Contact Information</Label>
            <div className="space-y-2 mt-2 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-500" />
                <span>+63 (48) 433-XXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span>Puerto Princesa City, Palawan</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Shield className="h-5 w-5" />
            Security & Compliance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-blue-700">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-blue-600" />
              <span>Encrypted data transmission (TLS 1.3)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-blue-600" />
              <span>Patient consent verification required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-blue-600" />
              <span>Audit trail maintained for all transfers</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-blue-600" />
              <span>Data Privacy Act of 2012 compliant</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}