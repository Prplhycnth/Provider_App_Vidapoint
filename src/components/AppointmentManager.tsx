import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { getUpcomingAppointmentsData, getMissedAppointmentsData, getPastAppointmentsData, centralPatientData } from '../data/mockData';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Plus, 
  Phone, 
  AlertTriangle, 
  CheckCircle,
  User,
  MapPin,
  Eye,
  X,
  FileSignature
} from 'lucide-react';

interface AppointmentManagerProps {
  user: any;
}

export function AppointmentManager({ user }: AppointmentManagerProps) {
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [appointments, setAppointments] = useState({
    upcoming: getUpcomingAppointmentsData(),
    missed: getMissedAppointmentsData(),
    past: getPastAppointmentsData()
  });

  // Use centralized data for consistency
  const upcomingAppointments = appointments.upcoming;
  const missedAppointments = appointments.missed;
  const pastAppointments = appointments.past;

  const handleMarkComplete = (appointmentId: string) => {
    const appointment = upcomingAppointments.find(apt => apt.id === appointmentId);
    if (appointment) {
      const completedAppointment = {
        ...appointment,
        status: 'completed' as const
      };
      
      setAppointments(prev => ({
        upcoming: prev.upcoming.filter(apt => apt.id !== appointmentId),
        missed: prev.missed,
        past: [completedAppointment, ...prev.past]
      }));
      
      alert(`Appointment marked as complete for ${appointment.patient}`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Appointment Management</h2>
          <p className="text-gray-600">Schedule and manage patient appointments</p>
        </div>
        <Dialog open={showScheduleForm} onOpenChange={setShowScheduleForm}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Schedule Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Schedule New Appointment</DialogTitle>
              <DialogDescription>
                Book a new appointment for a patient
              </DialogDescription>
            </DialogHeader>
            <ScheduleAppointmentForm onClose={() => setShowScheduleForm(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="logbook" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="logbook">
            <FileSignature className="h-4 w-4 mr-2" />
            Logbook
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="missed">
            Missed ({missedAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            Past ({pastAppointments.length})
          </TabsTrigger>
        </TabsList>

        {/* Upcoming Appointments */}
        <TabsContent value="upcoming" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Upcoming Appointments
              </CardTitle>
              <CardDescription>
                Scheduled visits that need attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{appointment.patient}</h3>
                          <Badge className={getStatusColor(appointment.status)}>
                            {appointment.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="h-4 w-4" />
                            <span>{formatDate(appointment.date)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{appointment.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>{appointment.type}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            <span>{appointment.phone}</span>
                          </div>
                        </div>
                        
                        <div className="mt-2 text-sm">
                          <strong>Gestational Age:</strong> {appointment.gestationalAge}
                        </div>
                        
                        {appointment.notes && (
                          <div className="mt-2 text-sm text-gray-600">
                            <strong>Notes:</strong> {appointment.notes}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleMarkComplete(appointment.id)}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Mark Complete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Missed Appointments */}
        <TabsContent value="missed" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                Missed Appointments - Requires Follow-up
              </CardTitle>
              <CardDescription>
                Patients who missed their scheduled appointments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {missedAppointments.map((appointment) => (
                  <div key={appointment.id} className="border border-orange-200 rounded-lg p-4 bg-orange-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{appointment.patient}</h3>
                          <Badge className="bg-red-100 text-red-800">
                            {appointment.daysMissed} days overdue
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="h-4 w-4" />
                            <span>Originally: {formatDate(appointment.originalDate)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{appointment.originalTime}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>{appointment.type}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            <span>{appointment.phone}</span>
                          </div>
                        </div>
                        
                        <div className="mt-2 text-sm">
                          <strong>Gestational Age:</strong> {appointment.gestationalAge}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <CalendarIcon className="h-4 w-4 mr-1" />
                              Reschedule
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Reschedule Appointment</DialogTitle>
                              <DialogDescription>
                                Reschedule missed appointment for {appointment.patient}
                              </DialogDescription>
                            </DialogHeader>
                            <RescheduleAppointmentForm 
                              appointment={appointment}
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

        {/* Past Appointments */}
        <TabsContent value="past" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Past Appointments - Completed
              </CardTitle>
              <CardDescription>
                History of completed patient appointments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pastAppointments.map((appointment) => (
                  <div key={appointment.id} className="border border-green-200 rounded-lg p-4 bg-green-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{appointment.patient}</h3>
                          <Badge className="bg-green-100 text-green-800">
                            Completed
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="h-4 w-4" />
                            <span>{formatDate(appointment.date)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{appointment.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>{appointment.type}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            <span>{appointment.phone}</span>
                          </div>
                        </div>
                        
                        <div className="mt-2 text-sm">
                          <strong>Gestational Age:</strong> {appointment.gestationalAge}
                        </div>
                        
                        {appointment.notes && (
                          <div className="mt-2 text-sm text-gray-600">
                            <strong>Notes:</strong> {appointment.notes}
                          </div>
                        )}

                        <div className="mt-2 text-xs text-gray-500">
                          <strong>Provider:</strong> {appointment.provider} | <strong>Facility:</strong> {appointment.facility}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-1" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Appointment Details</DialogTitle>
                              <DialogDescription>
                                Complete information for {appointment.patient}'s appointment
                              </DialogDescription>
                            </DialogHeader>
                            <AppointmentDetailsView appointment={appointment} />
                          </DialogContent>
                        </Dialog>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <CalendarIcon className="h-4 w-4 mr-1" />
                              Schedule Follow-up
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Schedule Follow-up Appointment</DialogTitle>
                              <DialogDescription>
                                Schedule a follow-up appointment for {appointment.patient}
                              </DialogDescription>
                            </DialogHeader>
                            <ScheduleAppointmentForm onClose={() => {}} preSelectedPatient={appointment.patient} />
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

        {/* Logbook Tab */}
        <TabsContent value="logbook" className="space-y-4">
          <AttendanceLogbook />
        </TabsContent>

      </Tabs>
    </div>
  );
}

function ScheduleAppointmentForm({ onClose, preSelectedPatient }: { onClose: () => void; preSelectedPatient?: string }) {
  const [formData, setFormData] = useState({
    patient: preSelectedPatient || '',
    appointmentType: '',
    date: '',
    time: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.patient && formData.appointmentType && formData.date && formData.time) {
      // Here you would typically save the appointment to your data store
      console.log('Scheduling appointment:', formData);
      onClose(); // Close the dialog after successful submission
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="patient">Patient Name</Label>
          <Input 
            id="patient"
            type="text"
            placeholder="Enter patient name"
            value={formData.patient}
            onChange={(e) => setFormData(prev => ({ ...prev, patient: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="appointmentType">Appointment Type</Label>
          <Select value={formData.appointmentType} onValueChange={(value) => setFormData(prev => ({ ...prev, appointmentType: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="prenatal">Prenatal Checkup</SelectItem>
              <SelectItem value="ultrasound">Ultrasound</SelectItem>
              <SelectItem value="labwork">Lab Work</SelectItem>
              <SelectItem value="followup">Follow-up Visit</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="date">Date</Label>
          <Input 
            id="date" 
            type="date" 
            value={formData.date}
            onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="time">Time</Label>
          <Input 
            id="time" 
            type="time" 
            value={formData.time}
            onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea 
          id="notes" 
          placeholder="Additional notes or instructions..." 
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
          disabled={!formData.patient || !formData.appointmentType || !formData.date || !formData.time}
        >
          Schedule Appointment
        </Button>
      </div>
    </form>
  );
}

function RescheduleAppointmentForm({ appointment, onClose }: { appointment: any, onClose: () => void }) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.date && formData.time) {
      // Here you would typically save the rescheduled appointment to your data store
      console.log('Rescheduling appointment:', formData);
      onClose(); // Close the dialog after successful submission
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="date">Date</Label>
          <Input 
            id="date" 
            type="date" 
            value={formData.date}
            onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="time">Time</Label>
          <Input 
            id="time" 
            type="time" 
            value={formData.time}
            onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea 
          id="notes" 
          placeholder="Additional notes or instructions..." 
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
          disabled={!formData.date || !formData.time}
        >
          Reschedule Appointment
        </Button>
      </div>
    </form>
  );
}

function AppointmentDetailsView({ appointment }: { appointment: any }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium text-gray-600">Patient Name</Label>
          <p className="text-lg font-semibold">{appointment.patient}</p>
        </div>
        <div>
          <Label className="text-sm font-medium text-gray-600">Appointment Type</Label>
          <p>{appointment.type}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium text-gray-600">Date</Label>
          <p>{new Date(appointment.date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}</p>
        </div>
        <div>
          <Label className="text-sm font-medium text-gray-600">Time</Label>
          <p>{appointment.time}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium text-gray-600">Gestational Age</Label>
          <p>{appointment.gestationalAge}</p>
        </div>
        <div>
          <Label className="text-sm font-medium text-gray-600">Contact Number</Label>
          <p>{appointment.phone}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium text-gray-600">Provider</Label>
          <p>{appointment.provider}</p>
        </div>
        <div>
          <Label className="text-sm font-medium text-gray-600">Facility</Label>
          <p>{appointment.facility}</p>
        </div>
      </div>

      {appointment.notes && (
        <div>
          <Label className="text-sm font-medium text-gray-600">Notes</Label>
          <p className="text-gray-700 mt-1">{appointment.notes}</p>
        </div>
      )}

      {appointment.reminders && appointment.reminders.length > 0 && (
        <div>
          <Label className="text-sm font-medium text-gray-600">Reminders Sent</Label>
          <div className="mt-2 space-y-1">
            {appointment.reminders.map((reminder: any, index: number) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>{reminder.type} sent on {reminder.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AttendanceLogbook() {
  const [logbookEntries, setLogbookEntries] = useState<any[]>([]);
  const [showLogForm, setShowLogForm] = useState(false);
  const [signature, setSignature] = useState('');
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = React.useState(false);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      setSignature(canvas.toDataURL());
    }
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setSignature('');
  };

  const handleLogAttendance = (formData: any) => {
    const newEntry = {
      id: Date.now().toString(),
      ...formData,
      signature,
      timestamp: new Date().toISOString(),
    };
    
    setLogbookEntries([newEntry, ...logbookEntries]);
    setShowLogForm(false);
    clearSignature();
    alert(`Attendance logged successfully for ${formData.patientName}`);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FileSignature className="h-5 w-5" />
              Patient Attendance Logbook
            </CardTitle>
            <CardDescription>
              Record patient check-up attendance with digital signature
            </CardDescription>
          </div>
          <Dialog open={showLogForm} onOpenChange={setShowLogForm}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Log Attendance
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Log Patient Attendance</DialogTitle>
                <DialogDescription>
                  Record patient check-up attendance for scheduled appointments or walk-ins
                </DialogDescription>
              </DialogHeader>
              <LogAttendanceForm 
                onSubmit={handleLogAttendance}
                onCancel={() => {
                  setShowLogForm(false);
                  clearSignature();
                }}
                canvasRef={canvasRef}
                startDrawing={startDrawing}
                draw={draw}
                stopDrawing={stopDrawing}
                clearSignature={clearSignature}
                signature={signature}
              />
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {logbookEntries.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <FileSignature className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p>No attendance records yet</p>
            <p className="text-sm">Click "Log Attendance" to record patient check-ups</p>
          </div>
        ) : (
          <div className="space-y-4">
            {logbookEntries.map((entry) => (
              <div key={entry.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{entry.patientName}</h3>
                      <Badge className={entry.appointmentType === 'walk-in' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}>
                        {entry.appointmentType === 'walk-in' ? 'Walk-in' : 'Scheduled'}
                      </Badge>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        <span>{new Date(entry.checkupDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{entry.checkupTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>Type: {entry.visitType}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        <span>{entry.contactNumber || 'N/A'}</span>
                      </div>
                    </div>

                    {entry.notes && (
                      <div className="mt-2 text-sm text-gray-600">
                        <strong>Notes:</strong> {entry.notes}
                      </div>
                    )}

                    <div className="mt-2 text-xs text-gray-500">
                      Logged on: {new Date(entry.timestamp).toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    {entry.signature && (
                      <div className="border rounded p-2 bg-gray-50">
                        <p className="text-xs text-gray-600 mb-1">Patient Signature:</p>
                        <img src={entry.signature} alt="Signature" className="h-12 w-24 object-contain" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function LogAttendanceForm({ 
  onSubmit, 
  onCancel, 
  canvasRef,
  startDrawing,
  draw,
  stopDrawing,
  clearSignature,
  signature
}: { 
  onSubmit: (data: any) => void;
  onCancel: () => void;
  canvasRef: React.RefObject<HTMLCanvasElement>;
  startDrawing: (e: React.MouseEvent<HTMLCanvasElement>) => void;
  draw: (e: React.MouseEvent<HTMLCanvasElement>) => void;
  stopDrawing: () => void;
  clearSignature: () => void;
  signature: string;
}) {
  const [formData, setFormData] = useState({
    patientName: '',
    appointmentType: 'scheduled',
    visitType: '',
    checkupDate: new Date().toISOString().split('T')[0],
    checkupTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    contactNumber: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.patientName && formData.visitType && signature) {
      onSubmit(formData);
    } else {
      alert('Please fill in all required fields and provide a signature');
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="patientName">Patient Name *</Label>
          <Input 
            id="patientName"
            type="text"
            placeholder="Enter patient name"
            value={formData.patientName}
            onChange={(e) => setFormData(prev => ({ ...prev, patientName: e.target.value }))}
            required
          />
        </div>
        <div>
          <Label htmlFor="appointmentType">Appointment Type *</Label>
          <Select value={formData.appointmentType} onValueChange={(value) => setFormData(prev => ({ ...prev, appointmentType: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="scheduled">Scheduled Appointment</SelectItem>
              <SelectItem value="walk-in">Walk-in</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="visitType">Visit Type *</Label>
          <Select value={formData.visitType} onValueChange={(value) => setFormData(prev => ({ ...prev, visitType: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select visit type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="prenatal">Prenatal Checkup</SelectItem>
              <SelectItem value="ultrasound">Ultrasound</SelectItem>
              <SelectItem value="labwork">Lab Work</SelectItem>
              <SelectItem value="followup">Follow-up Visit</SelectItem>
              <SelectItem value="emergency">Emergency Visit</SelectItem>
              <SelectItem value="consultation">Consultation</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="contactNumber">Contact Number</Label>
          <Input 
            id="contactNumber"
            type="tel"
            placeholder="+639XXXXXXXXX"
            value={formData.contactNumber}
            onChange={(e) => setFormData(prev => ({ ...prev, contactNumber: e.target.value }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="checkupDate">Check-up Date *</Label>
          <Input 
            id="checkupDate"
            type="date"
            value={formData.checkupDate}
            onChange={(e) => setFormData(prev => ({ ...prev, checkupDate: e.target.value }))}
            required
          />
        </div>
        <div>
          <Label htmlFor="checkupTime">Check-up Time *</Label>
          <Input 
            id="checkupTime"
            type="time"
            value={formData.checkupTime}
            onChange={(e) => setFormData(prev => ({ ...prev, checkupTime: e.target.value }))}
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea 
          id="notes"
          placeholder="Additional notes about the visit..."
          value={formData.notes}
          onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Patient Signature *</Label>
          <Button type="button" variant="outline" size="sm" onClick={clearSignature}>
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        </div>
        <div className="border-2 border-gray-300 rounded-lg bg-white">
          <canvas
            ref={canvasRef}
            width={600}
            height={150}
            className="w-full cursor-crosshair"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
          />
        </div>
        <p className="text-xs text-gray-500">Draw the patient's signature above</p>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button 
          type="submit"
          disabled={!formData.patientName || !formData.visitType || !signature}
        >
          <CheckCircle className="h-4 w-4 mr-1" />
          Log Attendance
        </Button>
      </div>
    </form>
  );
}