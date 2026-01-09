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
import { centralPatientData, getPatientById, getHighRiskPatients, getPatientsNeedingFollowUp } from '../data/mockData';
import { patientUpdateHistory } from '../data/mockUpdateHistory';
import { 
  Search, 
  Plus, 
  Eye, 
  Edit, 
  Phone, 
  MapPin, 
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Heart,
  Baby,
  User,
  ClipboardList
} from 'lucide-react';

interface PatientManagementProps {
  user: any;
}

// Audit log structure
interface AuditEntry {
  timestamp: string;
  user: string;
  action: string;
  field?: string;
  oldValue?: string;
  newValue?: string;
  notes?: string;
}

export function PatientManagement({ user }: PatientManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTrimester, setSelectedTrimester] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showAddPatient, setShowAddPatient] = useState(false);

  // Use centralized data for consistency
  const patients = centralPatientData.map(patient => ({
    ...patient,
    visits: patient.visits || [],
    labResults: patient.labResults || [],
    status: patient.status || 'Active',
    address: patient.address || `Barangay ${patient.barangay}, Puerto Princesa`,
    age: patient.age || 25,
    emergencyContact: patient.emergencyContact || patient.contactNumber,
    husband: patient.husband || 'Not specified',
    medicalHistory: patient.medicalHistory || ['None significant'],
    allergies: patient.allergies || ['No known allergies'],
    bloodType: patient.bloodType || 'Unknown'
  }));

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTrimester = selectedTrimester === 'all' || 
      (selectedTrimester === '1st' && patient.trimester === 1) ||
      (selectedTrimester === '2nd' && patient.trimester === 2) ||
      (selectedTrimester === '3rd' && patient.trimester === 3);
    
    return matchesSearch && matchesTrimester;
  });

  const getStatusColor = (status: string) => {
    if (!status) return 'bg-gray-100 text-gray-800';
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Missed': return 'bg-red-100 text-red-800';
      case 'Completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Patient Management</h2>
          <p className="text-gray-600">Monitor and manage maternal health records</p>
        </div>
        <Dialog open={showAddPatient} onOpenChange={setShowAddPatient}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add New Patient
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
              <DialogDescription>
                Register a new expectant mother in the system
              </DialogDescription>
            </DialogHeader>
            <AddPatientForm onClose={() => setShowAddPatient(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Patient List</CardTitle>
          <CardDescription>
            Current patients under your care ({filteredPatients.length} patients)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search patients by name or address..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedTrimester} onValueChange={setSelectedTrimester}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Trimester" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="1st">1st Trimester</SelectItem>
                <SelectItem value="2nd">2nd Trimester</SelectItem>
                <SelectItem value="3rd">3rd Trimester</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Patient Cards */}
          <div className="grid gap-4">
            {filteredPatients.map((patient) => (
              <div key={patient.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{patient.name}</h3>
                      <Badge className={getStatusColor(patient.status || 'Active')}>{patient.status || 'Active'}</Badge>
                      {patient.riskLevel === 'high' && (
                        <Badge className="bg-red-100 text-red-800" variant="outline">
                          At Risk
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Baby className="h-4 w-4" />
                        <span>{patient.gestationalWeek} weeks ({patient.trimester === 1 ? '1st' : patient.trimester === 2 ? '2nd' : '3rd'} trimester)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        <span>{patient.contactNumber}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{patient.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Last visit: {patient.lastVisit}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>Next: {patient.nextAppointment || 'Not scheduled'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        <span>{patient.visits?.length || 0} visits recorded</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
                        <PatientDetails patient={patient} />
                      </DialogContent>
                    </Dialog>
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Update Record
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
                        <UpdatePatientRecordForm patient={patient} user={user} onClose={() => {}} />
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PatientDetails({ patient }: { patient: any }) {
  return (
    <div className="space-y-6">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-red-500" />
          {patient.name} - Patient Record
        </DialogTitle>
        <DialogDescription>
          Complete maternal health record and visit history
        </DialogDescription>
      </DialogHeader>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="visits">Visit History</TabsTrigger>
          <TabsTrigger value="notes">Clinical Notes</TabsTrigger>
          <TabsTrigger value="history">Update History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Patient Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div><strong>Age:</strong> {patient.age} years</div>
                <div><strong>Phone:</strong> {patient.contactNumber}</div>
                <div><strong>Address:</strong> {patient.address}</div>
                <div><strong>Risk Level:</strong> 
                  {patient.riskLevel === 'high' ? (
                    <Badge className="ml-2 bg-red-100 text-red-800">
                      At Risk
                    </Badge>
                  ) : (
                    <span className="ml-2 text-gray-600">Normal</span>
                  )}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Pregnancy Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div><strong>Gestational Age:</strong> {patient.gestationalWeek} weeks</div>
                <div><strong>Trimester:</strong> {patient.trimester === 1 ? '1st' : patient.trimester === 2 ? '2nd' : '3rd'}</div>
                <div><strong>Last Visit:</strong> {patient.lastVisit}</div>
                <div><strong>Next Appointment:</strong> {patient.nextAppointment}</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="visits" className="space-y-4">
          <div className="space-y-3">
            {patient.visits.map((visit: any, index: number) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold">Visit {patient.visits.length - index}</h4>
                    <Badge>{visit.date}</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div><strong>Week:</strong> {visit.week}</div>
                    <div><strong>Weight:</strong> {visit.weight}</div>
                    <div><strong>Blood Pressure:</strong> {visit.bloodPressure}</div>
                  </div>
                  <div className="mt-3">
                    <strong>Notes:</strong> {visit.notes}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="notes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Add Clinical Note</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea placeholder="Enter clinical observations, treatment plans, or follow-up notes..." />
              <Button className="mt-3">Save Note</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Update History</CardTitle>
              <CardDescription>Track all changes and updates to patient records</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(patientUpdateHistory[patient.id] || []).map((entry) => (
                  <div key={entry.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Badge
                          className={
                            entry.category === 'medical' ? 'bg-blue-100 text-blue-800' :
                            entry.category === 'appointment' ? 'bg-green-100 text-green-800' :
                            entry.category === 'lab' ? 'bg-purple-100 text-purple-800' :
                            entry.category === 'prescription' ? 'bg-orange-100 text-orange-800' :
                            entry.category === 'personal' ? 'bg-gray-100 text-gray-800' :
                            'bg-indigo-100 text-indigo-800'
                          }
                        >
                          {entry.category}
                        </Badge>
                        <span className="font-medium">{entry.action}</span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(entry.timestamp).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>

                    <div className="grid gap-2 text-sm">
                      <div className="flex items-start gap-2">
                        <User className="h-4 w-4 mt-0.5 text-gray-500" />
                        <div>
                          <div className="font-medium">{entry.user.name}</div>
                          <div className="text-gray-600">{entry.user.role} - {entry.user.facility}</div>
                        </div>
                      </div>

                      {entry.field && (
                        <div className="flex items-center gap-2 text-gray-700">
                          <FileText className="h-4 w-4" />
                          <span><strong>{entry.field}:</strong> {entry.oldValue && <span className="line-through text-red-600 mr-2">{entry.oldValue}</span>}{entry.newValue && <span className="text-green-600">{entry.newValue}</span>}</span>
                        </div>
                      )}

                      {entry.notes && (
                        <div className="text-gray-600 mt-1">
                          {entry.notes}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function AddPatientForm({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    phone: '',
    gestationalAge: '',
    address: '',
    medicalHistory: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.fullName && formData.age && formData.phone && formData.gestationalAge) {
      // Here you would typically save the patient to your data store
      console.log('Adding patient:', formData);
      onClose(); // Close the dialog after successful submission
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="fullName">Full Name</Label>
          <Input 
            id="fullName" 
            placeholder="Enter patient's full name" 
            value={formData.fullName}
            onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="age">Age</Label>
          <Input 
            id="age" 
            type="number" 
            placeholder="Age" 
            value={formData.age}
            onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input 
            id="phone" 
            placeholder="+63 912 345 6789" 
            value={formData.phone}
            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="gestationalAge">Gestational Age (weeks)</Label>
          <Input 
            id="gestationalAge" 
            type="number" 
            placeholder="12" 
            value={formData.gestationalAge}
            onChange={(e) => setFormData(prev => ({ ...prev, gestationalAge: e.target.value }))}
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="address">Address</Label>
        <Input 
          id="address" 
          placeholder="Complete address" 
          value={formData.address}
          onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
        />
      </div>
      
      <div>
        <Label htmlFor="medicalHistory">Medical History</Label>
        <Textarea 
          id="medicalHistory" 
          placeholder="Previous pregnancies, medical conditions, allergies..." 
          value={formData.medicalHistory}
          onChange={(e) => setFormData(prev => ({ ...prev, medicalHistory: e.target.value }))}
        />
      </div>
      
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button 
          type="submit"
          disabled={!formData.fullName || !formData.age || !formData.phone || !formData.gestationalAge}
        >
          Add Patient
        </Button>
      </div>
    </form>
  );
}

function UpdatePatientRecordForm({ patient, user, onClose }: { patient: any, user: any, onClose: () => void }) {
  const [formData, setFormData] = useState({
    fullName: patient.name,
    age: patient.age,
    phone: patient.contactNumber,
    gestationalAge: patient.gestationalWeek,
    address: patient.address,
    medicalHistory: patient.medicalHistory.join(', ')
  });

  const [checkupData, setCheckupData] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: '',
    bloodPressure: '',
    heartRate: '',
    height: '',
    notes: ''
  });

  const [labResultData, setLabResultData] = useState({
    date: new Date().toISOString().split('T')[0],
    testType: '',
    result: '',
    status: 'Normal',
    notes: ''
  });

  const [vaccineData, setVaccineData] = useState({
    date: new Date().toISOString().split('T')[0],
    vaccineName: '',
    dosage: '',
    administeredBy: user.name,
    notes: ''
  });

  const [ultrasoundData, setUltrasoundData] = useState({
    date: new Date().toISOString().split('T')[0],
    scanType: '',
    findings: '',
    images: [] as File[],
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.fullName && formData.age && formData.phone && formData.gestationalAge) {
      console.log('Updating patient:', formData);
      onClose();
    }
  };

  const handleCheckupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Adding checkup record:', {
      patientId: patient.id,
      ...checkupData,
      week: patient.gestationalWeek,
      provider: user.name,
      facility: user.facilityName
    });
    alert('Checkup record added successfully!');
    setCheckupData({
      date: new Date().toISOString().split('T')[0],
      weight: '',
      bloodPressure: '',
      heartRate: '',
      height: '',
      notes: ''
    });
  };

  const handleLabResultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Adding lab result:', {
      patientId: patient.id,
      ...labResultData
    });
    alert('Lab result added successfully!');
    setLabResultData({
      date: new Date().toISOString().split('T')[0],
      testType: '',
      result: '',
      status: 'Normal',
      notes: ''
    });
  };

  const handleVaccineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Adding vaccine record:', {
      patientId: patient.id,
      ...vaccineData
    });
    alert('Vaccine record added successfully!');
    setVaccineData({
      date: new Date().toISOString().split('T')[0],
      vaccineName: '',
      dosage: '',
      administeredBy: user.name,
      notes: ''
    });
  };

  const handleUltrasoundSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Adding ultrasound record:', {
      patientId: patient.id,
      ...ultrasoundData,
      imageCount: ultrasoundData.images.length
    });
    alert(`Ultrasound record with ${ultrasoundData.images.length} image(s) added successfully!`);
    setUltrasoundData({
      date: new Date().toISOString().split('T')[0],
      scanType: '',
      findings: '',
      images: [],
      notes: ''
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUltrasoundData(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }));
  };

  const removeImage = (index: number) => {
    setUltrasoundData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Edit className="h-5 w-5 text-blue-600" />
          Update Patient Record
        </DialogTitle>
        <DialogDescription>
          Update patient information and add medical records for {patient.name}
        </DialogDescription>
      </DialogHeader>
      
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="checkup">Checkup</TabsTrigger>
          <TabsTrigger value="lab">Lab Results</TabsTrigger>
          <TabsTrigger value="vaccine">Vaccines</TabsTrigger>
          <TabsTrigger value="ultrasound">Ultrasound</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input 
                  id="fullName" 
                  placeholder="Enter patient's full name" 
                  value={formData.fullName}
                  onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="age">Age</Label>
                <Input 
                  id="age" 
                  type="number" 
                  placeholder="Age" 
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  placeholder="+63 912 345 6789" 
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="gestationalAge">Gestational Age (weeks)</Label>
                <Input 
                  id="gestationalAge" 
                  type="number" 
                  placeholder="12" 
                  value={formData.gestationalAge}
                  onChange={(e) => setFormData(prev => ({ ...prev, gestationalAge: e.target.value }))}
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="address">Address</Label>
              <Input 
                id="address" 
                placeholder="Complete address" 
                value={formData.address}
                onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
              />
            </div>
            
            <div>
              <Label htmlFor="medicalHistory">Medical History</Label>
              <Textarea 
                id="medicalHistory" 
                placeholder="Previous pregnancies, medical conditions, allergies..." 
                value={formData.medicalHistory}
                onChange={(e) => setFormData(prev => ({ ...prev, medicalHistory: e.target.value }))}
              />
            </div>
            
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={!formData.fullName || !formData.age || !formData.phone || !formData.gestationalAge}
              >
                Update Patient
              </Button>
            </div>
          </form>
        </TabsContent>

        <TabsContent value="checkup" className="space-y-4">
          <form className="space-y-4" onSubmit={handleCheckupSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="checkupDate">Visit Date</Label>
                <Input 
                  id="checkupDate" 
                  type="date" 
                  value={checkupData.date}
                  onChange={(e) => setCheckupData(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input 
                  id="weight" 
                  placeholder="60" 
                  value={checkupData.weight}
                  onChange={(e) => setCheckupData(prev => ({ ...prev, weight: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bloodPressure">Blood Pressure</Label>
                <Input 
                  id="bloodPressure" 
                  placeholder="120/80" 
                  value={checkupData.bloodPressure}
                  onChange={(e) => setCheckupData(prev => ({ ...prev, bloodPressure: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
                <Input 
                  id="heartRate" 
                  type="number"
                  placeholder="72" 
                  value={checkupData.heartRate}
                  onChange={(e) => setCheckupData(prev => ({ ...prev, heartRate: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="height">Height (cm)</Label>
              <Input 
                id="height" 
                type="number"
                placeholder="160" 
                value={checkupData.height}
                onChange={(e) => setCheckupData(prev => ({ ...prev, height: e.target.value }))}
              />
            </div>

            <div>
              <Label htmlFor="checkupNotes">Clinical Notes</Label>
              <Textarea 
                id="checkupNotes" 
                placeholder="Observations, findings, recommendations..." 
                value={checkupData.notes}
                onChange={(e) => setCheckupData(prev => ({ ...prev, notes: e.target.value }))}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={!checkupData.weight || !checkupData.bloodPressure}
              >
                Add Checkup Record
              </Button>
            </div>
          </form>
        </TabsContent>

        <TabsContent value="lab" className="space-y-4">
          <form className="space-y-4" onSubmit={handleLabResultSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="labDate">Test Date</Label>
                <Input 
                  id="labDate" 
                  type="date" 
                  value={labResultData.date}
                  onChange={(e) => setLabResultData(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="testType">Test Type</Label>
                <Select value={labResultData.testType} onValueChange={(value) => setLabResultData(prev => ({ ...prev, testType: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select test type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Complete Blood Count">Complete Blood Count</SelectItem>
                    <SelectItem value="Glucose Tolerance Test">Glucose Tolerance Test</SelectItem>
                    <SelectItem value="Urinalysis">Urinalysis</SelectItem>
                    <SelectItem value="Blood Type Test">Blood Type Test</SelectItem>
                    <SelectItem value="Rh Antibody Screen">Rh Antibody Screen</SelectItem>
                    <SelectItem value="Prenatal Panel">Prenatal Panel</SelectItem>
                    <SelectItem value="Ultrasound">Ultrasound</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="result">Test Result</Label>
              <Textarea 
                id="result" 
                placeholder="Enter test results and values..." 
                value={labResultData.result}
                onChange={(e) => setLabResultData(prev => ({ ...prev, result: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={labResultData.status} onValueChange={(value) => setLabResultData(prev => ({ ...prev, status: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="Abnormal">Abnormal</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="labNotes">Additional Notes</Label>
                <Input 
                  id="labNotes" 
                  placeholder="Clinical interpretation..." 
                  value={labResultData.notes}
                  onChange={(e) => setLabResultData(prev => ({ ...prev, notes: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={!labResultData.testType || !labResultData.result}
              >
                Add Lab Result
              </Button>
            </div>
          </form>
        </TabsContent>

        <TabsContent value="vaccine" className="space-y-4">
          <form className="space-y-4" onSubmit={handleVaccineSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="vaccineDate">Vaccination Date</Label>
                <Input 
                  id="vaccineDate" 
                  type="date" 
                  value={vaccineData.date}
                  onChange={(e) => setVaccineData(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="vaccineName">Vaccine Name</Label>
                <Select value={vaccineData.vaccineName} onValueChange={(value) => setVaccineData(prev => ({ ...prev, vaccineName: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vaccine" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tetanus Toxoid (TT1)">Tetanus Toxoid (TT1)</SelectItem>
                    <SelectItem value="Tetanus Toxoid (TT2)">Tetanus Toxoid (TT2)</SelectItem>
                    <SelectItem value="Tetanus Toxoid (TT3)">Tetanus Toxoid (TT3)</SelectItem>
                    <SelectItem value="Tetanus Toxoid (TT4)">Tetanus Toxoid (TT4)</SelectItem>
                    <SelectItem value="Tetanus Toxoid (TT5)">Tetanus Toxoid (TT5)</SelectItem>
                    <SelectItem value="Influenza">Influenza</SelectItem>
                    <SelectItem value="COVID-19">COVID-19</SelectItem>
                    <SelectItem value="Hepatitis B">Hepatitis B</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dosage">Dosage</Label>
                <Input 
                  id="dosage" 
                  placeholder="0.5 ml" 
                  value={vaccineData.dosage}
                  onChange={(e) => setVaccineData(prev => ({ ...prev, dosage: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="administeredBy">Administered By</Label>
                <Input 
                  id="administeredBy" 
                  value={vaccineData.administeredBy}
                  onChange={(e) => setVaccineData(prev => ({ ...prev, administeredBy: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="vaccineNotes">Notes</Label>
              <Textarea 
                id="vaccineNotes" 
                placeholder="Adverse reactions, next dose schedule..." 
                value={vaccineData.notes}
                onChange={(e) => setVaccineData(prev => ({ ...prev, notes: e.target.value }))}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={!vaccineData.vaccineName || !vaccineData.dosage}
              >
                Add Vaccine Record
              </Button>
            </div>
          </form>
        </TabsContent>

        <TabsContent value="ultrasound" className="space-y-4">
          <form className="space-y-4" onSubmit={handleUltrasoundSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="ultrasoundDate">Scan Date</Label>
                <Input 
                  id="ultrasoundDate" 
                  type="date" 
                  value={ultrasoundData.date}
                  onChange={(e) => setUltrasoundData(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="scanType">Scan Type</Label>
                <Select value={ultrasoundData.scanType} onValueChange={(value) => setUltrasoundData(prev => ({ ...prev, scanType: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select scan type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1st_trimester">1st Trimester Scan</SelectItem>
                    <SelectItem value="2nd_trimester">2nd Trimester Scan</SelectItem>
                    <SelectItem value="3rd_trimester">3rd Trimester Scan</SelectItem>
                    <SelectItem value="anatomy">Anatomy Scan</SelectItem>
                    <SelectItem value="growth">Growth Scan</SelectItem>
                    <SelectItem value="doppler">Doppler Study</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="findings">Findings</Label>
              <Textarea 
                id="findings" 
                placeholder="Describe ultrasound findings, measurements, and observations..." 
                value={ultrasoundData.findings}
                onChange={(e) => setUltrasoundData(prev => ({ ...prev, findings: e.target.value }))}
              />
            </div>

            <div>
              <Label htmlFor="images">Upload Ultrasound Images</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                <input 
                  id="images" 
                  type="file" 
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <label htmlFor="images" className="cursor-pointer">
                  <div className="text-gray-600">
                    <p className="font-semibold">Click to upload ultrasound images</p>
                    <p className="text-sm text-gray-500">PNG, JPG, DICOM up to 10MB each</p>
                  </div>
                </label>
              </div>
              
              {ultrasoundData.images.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="font-semibold text-sm">Uploaded Images ({ultrasoundData.images.length}):</p>
                  <div className="space-y-2">
                    {ultrasoundData.images.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                        <div className="flex-1">
                          <p className="text-sm font-medium">{file.name}</p>
                          <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                        </div>
                        <Button 
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeImage(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <Label htmlFor="ultrasoundNotes">Additional Notes</Label>
              <Textarea 
                id="ultrasoundNotes" 
                placeholder="Any additional notes or recommendations..." 
                value={ultrasoundData.notes}
                onChange={(e) => setUltrasoundData(prev => ({ ...prev, notes: e.target.value }))}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={!ultrasoundData.scanType}
              >
                Save Ultrasound Record
              </Button>
            </div>
          </form>
        </TabsContent>
      </Tabs>
    </>
  );
}

function getRiskColor(risk: string) {
  switch (risk) {
    case 'Low': return 'bg-green-100 text-green-800';
    case 'Medium': return 'bg-yellow-100 text-yellow-800';
    case 'High': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}