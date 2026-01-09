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
  Shield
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
        <Label htmlFor="consentNotification">Patient Consent Notification</Label>
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
          <p className="text-sm text-blue-800">Patient will receive <strong>App Notification + SMS</strong> to provide consent for sharing their medical records.</p>
        </div>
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
      
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button 
          type="submit"
          disabled={!formData.patient || !formData.facility || !formData.purpose}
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
    purpose: '',
    urgency: 'normal',
    specificRecords: '',
    justification: '',
    consentMethod: 'app_notification_sms'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.patient && formData.targetFacility && formData.purpose) {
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
          disabled={!formData.patient || !formData.targetFacility || !formData.purpose}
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
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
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
      lastActivity: '2024-09-29'
    },
    {
      id: 2,
      patient: 'Rosa Linda Santos',
      requestedFrom: 'Montes Medical Clinic',
      requestedOn: '2024-09-28',
      purpose: 'Lab results and specialist consultation notes',
      status: 'approved',
      gestationalAge: '24 weeks',
      urgency: 'normal',
      patientConsentStatus: 'obtained',
      lastActivity: '2024-09-28',
      consentDate: '2024-09-28',
      accessGrantedDate: '2024-09-28'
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
  ;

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
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="shared">
            Sent Records ({sharedRecords.length})
          </TabsTrigger>
          <TabsTrigger value="requests">
            Incoming Requests ({incomingRequests.filter(r => r.status === 'pending').length})
          </TabsTrigger>
          <TabsTrigger value="outgoing">
            Outgoing Requests ({outgoingRequests.filter(r => r.status === 'pending').length})
          </TabsTrigger>
          <TabsTrigger value="facilities">
            Connected Facilities ({connectedFacilities.length})
          </TabsTrigger>
        </TabsList>

        {/* Sent Records */}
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
                {sharedRecords.map((record) => (
                  <div key={record.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{record.patient}</h3>
                          <Badge className={getStatusColor(record.status)}>
                            {record.status}
                          </Badge>
                          {record.expiresIn && (
                            <Badge variant="outline" className="text-orange-600 border-orange-300">
                              <Clock className="h-3 w-3 mr-1" />
                              Expires in {record.expiresIn}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            <span>Sent to: {record.facility}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Sent on: {record.sentOn}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            <span>Purpose: {record.purpose}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>Sent by: {record.sentBy}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleUpdateRecord(record)}>
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          <ArrowRight className="h-4 w-4 mr-1" />
                          Update Access
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Incoming Requests */}
        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-500" />
                Incoming Data Requests
              </CardTitle>
              <CardDescription>
                Requests from other facilities to access patient records
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {incomingRequests.map((request) => (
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
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve & Share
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
                            Get Consent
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
                        {request.patientConsentStatus === 'pending' && (
                          <Button 
                            size="sm" 
                            className="bg-blue-600 hover:bg-blue-700"
                            onClick={() => {
                              const patient = centralPatientData.find(p => p.name === request.patient);
                              if (patient) {
                                setSelectedPatient(patient);
                                setShareFormData({
                                  patient: patient.name,
                                  facility: request.requestedFrom,
                                  purpose: request.purpose
                                });
                                setShowConsentDialog(true);
                              }
                            }}
                          >
                            <Signature className="h-4 w-4 mr-1" />
                            Obtain Consent
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4 mr-1" />
                          Contact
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
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 mr-1" />
                          Contact
                        </Button>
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
                      <Label className="text-sm font-medium">Shared With</Label>
                      <p>{selectedRecord.facility}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Sent Date</Label>
                      <p>{selectedRecord.sentOn}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Status</Label>
                      <Badge className={getStatusColor(selectedRecord.status)}>
                        {selectedRecord.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
                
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
                              console.log('Approving request with existing consent');
                              // Here you would approve the request since consent is already obtained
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
    </div>
  );
}