// Centralized mock data source for VidaPoint system
// This ensures consistency across all components: Dashboard, Reports, Geographic Analytics, 
// Appointment Manager, Patient Management, and Inter-Facility Portal

export interface PatientLocation {
  id: string;
  name: string;
  barangay: string;
  lat: number;
  lng: number;
  gestationalWeek: number;
  riskLevel: 'low' | 'medium' | 'high';
  lastVisit: string;
  contactNumber: string;
  facilityType?: 'bhw' | 'clinic' | 'hospital';
  trimester: 1 | 2 | 3;
  nextAppointment?: string;
  appointmentStatus?: 'scheduled' | 'completed' | 'missed' | 'rescheduled';
  // Extended patient data for Patient Management
  age: number;
  address: string;
  status: 'Active' | 'Inactive' | 'Transferred';
  emergencyContact: string;
  husband: string;
  medicalHistory: string[];
  allergies: string[];
  bloodType: string;
  // Visit history
  visits: Array<{
    date: string;
    week: number;
    weight: string;
    bloodPressure: string;
    notes: string;
    provider: string;
    facility: string;
  }>;
  // Lab results
  labResults: Array<{
    date: string;
    type: string;
    result: string;
    status: 'Normal' | 'Abnormal' | 'Pending';
    notes?: string;
  }>;
}

export interface Appointment {
  id: string;
  patientId: string;
  patient: string;
  date: string;
  time: string;
  type: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'missed';
  phone: string;
  notes: string;
  gestationalAge: string;
  provider: string;
  facility: string;
  reminders: Array<{
    type: 'SMS' | 'Call';
    sent: boolean;
    date: string;
  }>;
}

export interface InterFacilityRecord {
  id: string;
  patientId: string;
  patient: string;
  sharedWith: string;
  sharedBy: string;
  dateShared: string;
  status: 'active' | 'expired' | 'revoked';
  purpose: string;
  gestationalAge: string;
  lastUpdate: string;
  accessLevel: 'read' | 'write' | 'full';
  expiryDate: string;
  senderName?: string;
  recipientName?: string;
  requestedBy?: string;
}

export interface BarangayStats {
  name: string;
  patientCount: number;
  highRiskCount: number;
  averageGestationalWeek: number;
  recentlyActive: number;
  ancCoverage: number;
  missedAppointments: number;
}

// Centralized patient data based on personas - including Maria Anne Gabuco (Persona 1)
export const centralPatientData: PatientLocation[] = [
  // Include Persona 1: Maria Anne Gabuco - Rural area, high tech savviness, missed appointments due to distance
  { 
    id: '1', 
    name: 'Maria Anne Gabuco', 
    barangay: 'Poblacion', 
    lat: 9.7392, 
    lng: 118.7353, 
    gestationalWeek: 24, 
    riskLevel: 'medium', 
    lastVisit: '2024-12-20', 
    contactNumber: '+639123456789',
    trimester: 2,
    nextAppointment: '2025-10-26',
    appointmentStatus: 'scheduled',
    age: 22,
    address: 'Rural area, Barangay Poblacion, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639987654321',
    husband: 'Juan Gabuco',
    medicalHistory: ['None significant'],
    allergies: ['No known allergies'],
    bloodType: 'O+',
    visits: [
      { 
        date: '2024-12-20', 
        week: 24, 
        weight: '58kg', 
        bloodPressure: '110/70', 
        notes: 'Healthy pregnancy progression, baby active', 
        provider: 'Nena Teresa Bentulan',
        facility: 'Poblacion Barangay Health Center'
      },
      { 
        date: '2024-11-20', 
        week: 20, 
        weight: '56kg', 
        bloodPressure: '115/75', 
        notes: 'Ultrasound scheduled, normal development', 
        provider: 'Dr. Julian Montes',
        facility: 'Montes Medical Clinic'
      }
    ],
    labResults: [
      {
        date: '2024-12-18',
        type: 'Complete Blood Count',
        result: 'Hemoglobin: 11.5 g/dL',
        status: 'Normal',
        notes: 'Slight anemia, iron supplements recommended'
      }
    ]
  },
  
  // Other patients representing similar rural expectant mothers like Maria Anne
  { 
    id: '2', 
    name: 'Anna Cruz', 
    barangay: 'Poblacion', 
    lat: 9.7401, 
    lng: 118.7365, 
    gestationalWeek: 32, 
    riskLevel: 'low', 
    lastVisit: '2024-12-29', 
    contactNumber: '+639123456790',
    trimester: 3,
    nextAppointment: '2025-10-18',
    appointmentStatus: 'scheduled',
    age: 26,
    address: 'Barangay Poblacion, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639876543210',
    husband: 'Pedro Cruz',
    medicalHistory: ['Previous normal delivery (2022)'],
    allergies: ['No known allergies'],
    bloodType: 'A+',
    visits: [
      { 
        date: '2024-12-29', 
        week: 32, 
        weight: '68kg', 
        bloodPressure: '120/80', 
        notes: 'Baby in good position, preparing for delivery', 
        provider: 'Dr. Julian Montes',
        facility: 'Puerto Princesa General Hospital'
      }
    ],
    labResults: [
      {
        date: '2024-12-25',
        type: 'Glucose Tolerance Test',
        result: 'Normal glucose levels',
        status: 'Normal'
      }
    ]
  },
  { 
    id: '3', 
    name: 'Rosa Dela Cruz', 
    barangay: 'Poblacion', 
    lat: 9.7385, 
    lng: 118.7340, 
    gestationalWeek: 16, 
    riskLevel: 'low', 
    lastVisit: '2024-12-30', 
    contactNumber: '+639123456791',
    trimester: 2,
    nextAppointment: '2025-10-24',
    appointmentStatus: 'scheduled',
    age: 19,
    address: 'Barangay Poblacion, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639654321987',
    husband: 'Roberto Dela Cruz',
    medicalHistory: ['First pregnancy'],
    allergies: ['Penicillin'],
    bloodType: 'B+',
    visits: [
      { 
        date: '2024-12-30', 
        week: 16, 
        weight: '52kg', 
        bloodPressure: '105/65', 
        notes: 'First pregnancy, patient education provided', 
        provider: 'Dr. Julian Montes',
        facility: 'Montes Medical Clinic'
      }
    ],
    labResults: [
      {
        date: '2024-12-28',
        type: 'Prenatal Panel',
        result: 'All normal values',
        status: 'Normal'
      }
    ]
  },
  
  // Barangay San Pedro - Rural patients who might need follow-up
  { 
    id: '4', 
    name: 'Carmen Reyes', 
    barangay: 'San Pedro', 
    lat: 9.7450, 
    lng: 118.7280, 
    gestationalWeek: 36, 
    riskLevel: 'high', 
    lastVisit: '2024-12-15', 
    contactNumber: '+639123456792',
    trimester: 3,
    nextAppointment: '2025-10-20',
    appointmentStatus: 'scheduled',
    age: 35,
    address: 'Barangay San Pedro, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639765432109',
    husband: 'Miguel Reyes',
    medicalHistory: ['Gestational diabetes (previous pregnancy)', 'Hypertension'],
    allergies: ['Aspirin'],
    bloodType: 'AB+',
    visits: [
      { 
        date: '2024-12-15', 
        week: 36, 
        weight: '75kg', 
        bloodPressure: '140/90', 
        notes: 'High-risk pregnancy, monitoring blood pressure and glucose', 
        provider: 'Dr. Julian Montes',
        facility: 'Montes Medical Clinic'
      }
    ],
    labResults: [
      {
        date: '2024-12-10',
        type: 'Glucose Tolerance Test',
        result: 'Elevated glucose levels - 180 mg/dL',
        status: 'Abnormal',
        notes: 'Gestational diabetes confirmed, dietary management started'
      }
    ]
  },
  { 
    id: '5', 
    name: 'Elena Garcia', 
    barangay: 'San Pedro', 
    lat: 9.7465, 
    lng: 118.7295, 
    gestationalWeek: 28, 
    riskLevel: 'medium', 
    lastVisit: '2024-12-31', 
    contactNumber: '+639123456793',
    trimester: 3,
    nextAppointment: '2025-10-25',
    appointmentStatus: 'scheduled',
    age: 24,
    address: 'Barangay San Pedro, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639543216780',
    husband: 'Carlos Garcia',
    medicalHistory: ['None significant'],
    allergies: ['No known allergies'],
    bloodType: 'O-',
    visits: [
      { 
        date: '2024-12-31', 
        week: 28, 
        weight: '62kg', 
        bloodPressure: '118/78', 
        notes: 'Normal progression, Rh-negative monitoring', 
        provider: 'Dr. Julian Montes',
        facility: 'Montes Medical Clinic'
      }
    ],
    labResults: [
      {
        date: '2024-12-29',
        type: 'Rh Antibody Screen',
        result: 'Negative antibodies',
        status: 'Normal',
        notes: 'Continue Rh monitoring protocol'
      }
    ]
  },
  { 
    id: '6', 
    name: 'Lisa Mendoza', 
    barangay: 'San Pedro', 
    lat: 9.7440, 
    lng: 118.7270, 
    gestationalWeek: 20, 
    riskLevel: 'low', 
    lastVisit: '2024-12-18', 
    contactNumber: '+639123456794',
    trimester: 2,
    nextAppointment: '2025-10-21',
    appointmentStatus: 'scheduled',
    age: 28,
    address: 'Rural area, Barangay San Pedro, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639432187650',
    husband: 'Mark Mendoza',
    medicalHistory: ['Previous miscarriage (2021)'],
    allergies: ['No known allergies'],
    bloodType: 'A-',
    visits: [
      { 
        date: '2024-12-18', 
        week: 20, 
        weight: '60kg', 
        bloodPressure: '115/70', 
        notes: 'Previous miscarriage concern, extra monitoring', 
        provider: 'Dr. Julian Montes',
        facility: 'Montes Medical Clinic'
      }
    ],
    labResults: [
      {
        date: '2024-12-15',
        type: 'Rh Factor Test',
        result: 'A-negative confirmed',
        status: 'Normal',
        notes: 'Continue Rh monitoring protocol'
      }
    ]
  },
  { 
    id: '7', 
    name: 'Grace Flores', 
    barangay: 'San Pedro', 
    lat: 9.7455, 
    lng: 118.7285, 
    gestationalWeek: 12, 
    riskLevel: 'low', 
    lastVisit: '2024-12-30', 
    contactNumber: '+639123456795',
    trimester: 1,
    nextAppointment: '2025-10-27',
    appointmentStatus: 'scheduled',
    age: 21,
    address: 'Barangay San Pedro, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639321876540',
    husband: 'Carlos Flores',
    medicalHistory: ['First pregnancy'],
    allergies: ['No known allergies'],
    bloodType: 'O+',
    visits: [
      { 
        date: '2024-12-30', 
        week: 12, 
        weight: '50kg', 
        bloodPressure: '108/65', 
        notes: 'First prenatal visit, healthy start', 
        provider: 'Dr. Julian Montes',
        facility: 'Montes Medical Clinic'
      }
    ],
    labResults: [
      {
        date: '2024-12-28',
        type: 'First Trimester Panel',
        result: 'All values normal',
        status: 'Normal'
      }
    ]
  },
  
  // Barangay Bancao-Bancao - Mixed rural/urban patients
  { 
    id: '8', 
    name: 'Jennifer Torres', 
    barangay: 'Bancao-Bancao', 
    lat: 9.7520, 
    lng: 118.7180, 
    gestationalWeek: 22, 
    riskLevel: 'medium', 
    lastVisit: '2024-12-29', 
    contactNumber: '+639123456796',
    trimester: 2,
    nextAppointment: '2025-01-11',
    appointmentStatus: 'completed',
    age: 30,
    address: 'Barangay Bancao-Bancao, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639876543210',
    husband: 'Roberto Torres',
    medicalHistory: ['Normal delivery (2020)'],
    allergies: ['No known allergies'],
    bloodType: 'B+',
    visits: [
      { 
        date: '2024-12-29', 
        week: 22, 
        weight: '64kg', 
        bloodPressure: '118/76', 
        notes: 'Second pregnancy progressing well', 
        provider: 'Dr. Julian Montes',
        facility: 'Montes Medical Clinic'
      }
    ],
    labResults: [
      {
        date: '2024-12-26',
        type: 'Glucose Test',
        result: 'Normal glucose levels',
        status: 'Normal'
      }
    ]
  },
  { 
    id: '9', 
    name: 'Michelle Ramos', 
    barangay: 'Bancao-Bancao', 
    lat: 9.7535, 
    lng: 118.7195, 
    gestationalWeek: 30, 
    riskLevel: 'high', 
    lastVisit: '2024-12-12', 
    contactNumber: '+639123456797',
    trimester: 3,
    nextAppointment: '2025-01-05',
    appointmentStatus: 'missed',
    age: 33,
    address: 'Barangay Bancao-Bancao, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639765432108',
    husband: 'Antonio Ramos',
    medicalHistory: ['Gestational diabetes (current pregnancy)', 'Previous C-section (2019)'],
    allergies: ['No known allergies'],
    bloodType: 'AB-',
    visits: [
      { 
        date: '2024-12-12', 
        week: 30, 
        weight: '78kg', 
        bloodPressure: '145/95', 
        notes: 'High-risk pregnancy, monitoring gestational diabetes and hypertension', 
        provider: 'Dr. Julian Montes',
        facility: 'Montes Medical Clinic'
      }
    ],
    labResults: [
      {
        date: '2024-12-10',
        type: 'Blood Glucose Monitoring',
        result: 'Elevated glucose - 160 mg/dL',
        status: 'Abnormal',
        notes: 'Gestational diabetes confirmed, dietary management required'
      }
    ]
  },
  { 
    id: '10', 
    name: 'Patricia Jimenez', 
    barangay: 'Bancao-Bancao', 
    lat: 9.7510, 
    lng: 118.7170, 
    gestationalWeek: 18, 
    riskLevel: 'low', 
    lastVisit: '2024-12-31', 
    contactNumber: '+639123456798',
    trimester: 2,
    nextAppointment: '2025-01-17',
    appointmentStatus: 'scheduled',
    age: 25,
    address: 'Barangay Bancao-Bancao, Puerto Princesa',
    status: 'Active',
    emergencyContact: '+639654321098',
    husband: 'Miguel Jimenez',
    medicalHistory: ['None significant'],
    allergies: ['No known allergies'],
    bloodType: 'O+',
    visits: [
      { 
        date: '2024-12-31', 
        week: 18, 
        weight: '57kg', 
        bloodPressure: '112/72', 
        notes: 'Normal pregnancy progression, anatomy scan scheduled', 
        provider: 'Dr. Julian Montes',
        facility: 'Montes Medical Clinic'
      }
    ],
    labResults: [
      {
        date: '2024-12-28',
        type: 'Second Trimester Panel',
        result: 'All normal values',
        status: 'Normal'
      }
    ]
  },
  
  // Barangay Manalo - Urban patients with better access
  { 
    id: '11', 
    name: 'Sarah Villanueva', 
    barangay: 'Manalo', 
    lat: 9.7300, 
    lng: 118.7400, 
    gestationalWeek: 26, 
    riskLevel: 'medium', 
    lastVisit: '2024-12-27', 
    contactNumber: '+639123456799',
    trimester: 2,
    nextAppointment: '2025-01-10',
    appointmentStatus: 'completed'
  },
  { 
    id: '12', 
    name: 'Diana Perez', 
    barangay: 'Manalo', 
    lat: 9.7315, 
    lng: 118.7415, 
    gestationalWeek: 34, 
    riskLevel: 'high', 
    lastVisit: '2024-12-30', 
    contactNumber: '+639123456800',
    trimester: 3,
    nextAppointment: '2025-01-06',
    appointmentStatus: 'scheduled'
  },
  
  // Barangay Tagumpay - More rural patients needing outreach
  { 
    id: '13', 
    name: 'Josephine Castro', 
    barangay: 'Tagumpay', 
    lat: 9.7200, 
    lng: 118.7500, 
    gestationalWeek: 14, 
    riskLevel: 'low', 
    lastVisit: '2024-12-10', 
    contactNumber: '+639123456801',
    trimester: 1,
    nextAppointment: '2025-01-07',
    appointmentStatus: 'missed'
  },
  { 
    id: '14', 
    name: 'Rebecca Aquino', 
    barangay: 'Tagumpay', 
    lat: 9.7215, 
    lng: 118.7515, 
    gestationalWeek: 38, 
    riskLevel: 'high', 
    lastVisit: '2024-12-28', 
    contactNumber: '+639123456802',
    trimester: 3,
    nextAppointment: '2025-01-04',
    appointmentStatus: 'scheduled'
  },
  { 
    id: '15', 
    name: 'Christina Lopez', 
    barangay: 'Tagumpay', 
    lat: 9.7185, 
    lng: 118.7485, 
    gestationalWeek: 21, 
    riskLevel: 'medium', 
    lastVisit: '2024-12-08', 
    contactNumber: '+639123456803',
    trimester: 2,
    nextAppointment: '2025-01-18',
    appointmentStatus: 'rescheduled'
  }
];

// Centralized appointment data - consistent across all appointment-related components
export const centralAppointmentData: Appointment[] = [
  // Today's appointments (2025-10-18)
  {
    id: 'apt_today_1',
    patientId: '14',
    patient: 'Rebecca Aquino',
    date: '2025-10-18',
    time: '9:00 AM',
    type: '3rd Trimester Checkup',
    status: 'confirmed',
    phone: '+639123456802',
    notes: 'High-risk pregnancy monitoring',
    gestationalAge: '38 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-17' }
    ]
  },
  {
    id: 'apt_today_2',
    patientId: '9',
    patient: 'Michelle Ramos',
    date: '2025-10-18',
    time: '11:30 AM',
    type: 'Gestational Diabetes Follow-up',
    status: 'pending',
    phone: '+639123456797',
    notes: 'Rescheduled from missed appointment',
    gestationalAge: '30 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-17' },
      { type: 'Call', sent: true, date: '2025-10-18' }
    ]
  },
  {
    id: 'apt_today_3',
    patientId: '2',
    patient: 'Anna Cruz',
    date: '2025-10-18',
    time: '2:00 PM',
    type: '3rd Trimester Checkup',
    status: 'confirmed',
    phone: '+639123456790',
    notes: 'Routine prenatal checkup',
    gestationalAge: '32 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-17' }
    ]
  },
  // Additional today's appointment (mocked for current date)
  {
    id: 'apt_today_new',
    patientId: '1',
    patient: 'Maria Anne Gabuco',
    date: '2025-12-01',
    time: '10:30 AM',
    type: 'Follow-up Checkup',
    status: 'confirmed',
    phone: '+639123456789',
    notes: 'Mock appointment for today',
    gestationalAge: '24 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-11-30' }
    ]
  },
  
  // Upcoming appointments
  {
    id: 'apt_1',
    patientId: '13',
    patient: 'Josephine Castro',
    date: '2025-10-19',
    time: '2:00 PM',
    type: '1st Trimester Follow-up',
    status: 'confirmed',
    phone: '+639123456801',
    notes: 'Rescheduled missed appointment',
    gestationalAge: '14 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-18' }
    ]
  },
  {
    id: 'apt_2',
    patientId: '4',
    patient: 'Carmen Reyes',
    date: '2025-10-20',
    time: '10:00 AM',
    type: 'High-Risk Monitoring',
    status: 'confirmed',
    phone: '+639123456792',
    notes: 'Urgent follow-up needed for high-risk pregnancy',
    gestationalAge: '36 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-19' }
    ]
  },
  {
    id: 'apt_3',
    patientId: '6',
    patient: 'Lisa Mendoza',
    date: '2025-10-21',
    time: '3:30 PM',
    type: '2nd Trimester Checkup',
    status: 'confirmed',
    phone: '+639123456794',
    notes: 'Rescheduled appointment, previous miscarriage monitoring',
    gestationalAge: '20 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-20' }
    ]
  },
  {
    id: 'apt_4',
    patientId: '11',
    patient: 'Sarah Villanueva',
    date: '2025-10-22',
    time: '1:00 PM',
    type: '2nd Trimester Checkup',
    status: 'pending',
    phone: '+639123456799',
    notes: 'Routine prenatal checkup',
    gestationalAge: '26 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: []
  },
  {
    id: 'apt_5',
    patientId: '8',
    patient: 'Jennifer Torres',
    date: '2025-10-23',
    time: '11:00 AM',
    type: '2nd Trimester Checkup',
    status: 'confirmed',
    phone: '+639123456796',
    notes: 'Second pregnancy progressing well',
    gestationalAge: '22 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-22' }
    ]
  },
  {
    id: 'apt_6',
    patientId: '3',
    patient: 'Rosa Dela Cruz',
    date: '2025-10-24',
    time: '3:00 PM',
    type: '2nd Trimester Follow-up',
    status: 'pending',
    phone: '+639123456791',
    notes: 'First pregnancy education and monitoring',
    gestationalAge: '16 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: []
  },
  {
    id: 'apt_7',
    patientId: '5',
    patient: 'Elena Garcia',
    date: '2025-10-25',
    time: '11:00 AM',
    type: 'Ultrasound Appointment',
    status: 'confirmed',
    phone: '+639123456793',
    notes: 'Routine ultrasound scan',
    gestationalAge: '28 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-24' }
    ]
  },
  {
    id: 'apt_8',
    patientId: '1',
    patient: 'Maria Anne Gabuco',
    date: '2025-10-26',
    time: '9:00 AM',
    type: '2nd Trimester Checkup',
    status: 'confirmed',
    phone: '+639123456789',
    notes: 'Follow-up appointment, transportation arranged',
    gestationalAge: '24 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-25' }
    ]
  },
  {
    id: 'apt_9',
    patientId: '7',
    patient: 'Grace Flores',
    date: '2025-10-27',
    time: '2:30 PM',
    type: '1st Trimester Follow-up',
    status: 'pending',
    phone: '+639123456795',
    notes: 'First pregnancy progress check',
    gestationalAge: '12 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: []
  },
  {
    id: 'apt_10',
    patientId: '10',
    patient: 'Patricia Jimenez',
    date: '2025-10-28',
    time: '4:00 PM',
    type: '2nd Trimester Checkup',
    status: 'confirmed',
    phone: '+639123456798',
    notes: 'Anatomy scan scheduled, normal pregnancy progression',
    gestationalAge: '18 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-10-27' }
    ]
  },
  {
    id: 'apt_11',
    patientId: '10',
    patient: 'Patricia Jimenez',
    date: '2025-01-17',
    time: '4:00 PM',
    type: '2nd Trimester Checkup',
    status: 'confirmed',
    phone: '+639123456798',
    notes: 'Anatomy scan scheduled, normal pregnancy progression',
    gestationalAge: '18 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-01-16' }
    ]
  },
  {
    id: 'apt_12',
    patientId: '15',
    patient: 'Christina Lopez',
    date: '2025-01-18',
    time: '1:30 PM',
    type: '2nd Trimester Checkup',
    status: 'pending',
    phone: '+639123456803',
    notes: 'Rescheduled appointment',
    gestationalAge: '21 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: []
  },
  {
    id: 'apt_13',
    patientId: '12',
    patient: 'Diana Perez',
    date: '2025-01-19',
    time: '10:00 AM',
    type: '3rd Trimester High-Risk Monitoring',
    status: 'confirmed',
    phone: '+639123456800',
    notes: 'High-risk pregnancy, requires specialist consultation',
    gestationalAge: '34 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-01-18' }
    ]
  },
  {
    id: 'apt_14',
    patientId: '4',
    patient: 'Carmen Reyes',
    date: '2025-01-20',
    time: '2:00 PM',
    type: 'Gestational Diabetes Follow-up',
    status: 'confirmed',
    phone: '+639123456792',
    notes: 'Follow-up for gestational diabetes management and birth planning',
    gestationalAge: '37 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-01-19' }
    ]
  },

  // More upcoming appointments for next week
  {
    id: 'apt_15',
    patientId: '11',
    patient: 'Sarah Villanueva',
    date: '2025-01-21',
    time: '10:00 AM',
    type: '2nd Trimester Follow-up',
    status: 'confirmed',
    phone: '+639123456799',
    notes: 'Routine follow-up appointment',
    gestationalAge: '27 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-01-20' }
    ]
  },
  {
    id: 'apt_16',
    patientId: '9',
    patient: 'Michelle Ramos',
    date: '2025-01-22',
    time: '11:30 AM',
    type: 'High-Risk Monitoring',
    status: 'pending',
    phone: '+639123456797',
    notes: 'Continued monitoring for gestational diabetes',
    gestationalAge: '31 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: []
  },
  {
    id: 'apt_17',
    patientId: '15',
    patient: 'Christina Lopez',
    date: '2025-01-23',
    time: '2:00 PM',
    type: '2nd Trimester Checkup',
    status: 'confirmed',
    phone: '+639123456803',
    notes: 'Regular prenatal checkup',
    gestationalAge: '22 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-01-22' }
    ]
  },
  {
    id: 'apt_18',
    patientId: '6',
    patient: 'Lisa Mendoza',
    date: '2025-01-24',
    time: '3:30 PM',
    type: '2nd Trimester Checkup',
    status: 'confirmed',
    phone: '+639123456794',
    notes: 'Follow-up after rescheduled appointment',
    gestationalAge: '21 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2025-01-23' }
    ]
  },

  // Past appointments (completed)
  {
    id: 'apt_past_1',
    patientId: '1',
    patient: 'Maria Anne Gabuco',
    date: '2024-12-24',
    time: '9:00 AM',
    type: '2nd Trimester Checkup',
    status: 'completed',
    phone: '+639123456789',
    notes: 'Healthy pregnancy progression, baby active',
    gestationalAge: '20 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-19' }
    ]
  },
  {
    id: 'apt_past_2',
    patientId: '2',
    patient: 'Anna Cruz',
    date: '2024-12-29',
    time: '2:00 PM',
    type: '3rd Trimester Checkup',
    status: 'completed',
    phone: '+639123456790',
    notes: 'Baby in good position, preparing for delivery',
    gestationalAge: '31 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-28' }
    ]
  },
  {
    id: 'apt_past_3',
    patientId: '3',
    patient: 'Rosa Dela Cruz',
    date: '2024-12-30',
    time: '3:30 PM',
    type: '2nd Trimester Checkup',
    status: 'completed',
    phone: '+639123456791',
    notes: 'First pregnancy, patient education provided',
    gestationalAge: '15 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-29' }
    ]
  },
  {
    id: 'apt_past_4',
    patientId: '5',
    patient: 'Elena Garcia',
    date: '2024-12-31',
    time: '11:30 AM',
    type: '3rd Trimester Checkup',
    status: 'completed',
    phone: '+639123456793',
    notes: 'Normal progression, Rh-negative monitoring',
    gestationalAge: '27 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-30' }
    ]
  },
  {
    id: 'apt_past_5',
    patientId: '8',
    patient: 'Jennifer Torres',
    date: '2024-12-29',
    time: '1:00 PM',
    type: '2nd Trimester Checkup',
    status: 'completed',
    phone: '+639123456796',
    notes: 'Second pregnancy progressing well',
    gestationalAge: '21 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-28' }
    ]
  },
  {
    id: 'apt_past_6',
    patientId: '10',
    patient: 'Patricia Jimenez',
    date: '2024-12-31',
    time: '4:30 PM',
    type: '2nd Trimester Checkup',
    status: 'completed',
    phone: '+639123456798',
    notes: 'Normal pregnancy progression, anatomy scan scheduled',
    gestationalAge: '17 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-30' }
    ]
  },
  {
    id: 'apt_past_7',
    patientId: '12',
    patient: 'Diana Perez',
    date: '2024-12-30',
    time: '3:00 PM',
    type: '3rd Trimester Checkup',
    status: 'completed',
    phone: '+639123456800',
    notes: 'High-risk pregnancy monitoring',
    gestationalAge: '33 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinis',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-29' }
    ]
  },

  // Missed appointments
  {
    id: 'apt_missed_1',
    patientId: '4',
    patient: 'Carmen Reyes',
    date: '2024-12-22',
    time: '2:00 PM',
    type: 'High-Risk Monitoring',
    status: 'missed',
    phone: '+639123456792',
    notes: 'High-risk pregnancy, urgent follow-up needed',
    gestationalAge: '35 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-21' },
      { type: 'Call', sent: true, date: '2024-12-22' }
    ]
  },
  {
    id: 'apt_missed_2',
    patientId: '9',
    patient: 'Michelle Ramos',
    date: '2024-12-30',
    time: '11:30 AM',
    type: 'Gestational Diabetes Follow-up',
    status: 'missed',
    phone: '+639123456797',
    notes: 'Missed appointment, requires rescheduling',
    gestationalAge: '29 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-29' },
      { type: 'Call', sent: true, date: '2024-12-30' }
    ]
  },
  {
    id: 'apt_missed_3',
    patientId: '12',
    patient: 'Diana Perez',
    date: '2024-12-18',
    time: '2:00 PM',
    type: '1st Trimester Follow-up',
    status: 'missed',
    phone: '+639123456800',
    notes: 'Missed appointment, requires education and monitoring',
    gestationalAge: '34 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-17' }
    ]
  },
  {
    id: 'apt_missed_4',
    patientId: '14',
    patient: 'Rebecca Aquino',
    date: '2024-12-28',
    time: '10:00 AM',
    type: '3rd Trimester Checkup',
    status: 'missed',
    phone: '+639123456802',
    notes: 'Missed appointment, requires rescheduling',
    gestationalAge: '38 weeks',
    provider: 'Dr. Julian Montes',
    facility: 'Montes Medical Clinic',
    reminders: [
      { type: 'SMS', sent: true, date: '2024-12-27' }
    ]
  }
];

// Centralized inter-facility sharing data
export const centralInterFacilityData: InterFacilityRecord[] = [
  {
    id: 'if_1',
    patientId: '1',
    patient: 'Maria Anne Gabuco',
    sharedWith: 'Puerto Princesa General Hospital',
    sharedBy: 'Montes Medical Clinic',
    dateShared: '2024-12-21',
    status: 'active',
    purpose: 'High-risk consultation referral',
    gestationalAge: '24 weeks',
    lastUpdate: '2024-12-30',
    accessLevel: 'read',
    expiryDate: '2025-03-21',
    senderName: 'Dr. Julian Montes',
    recipientName: 'Dr. Maria Santos',
    requestedBy: 'Dr. Maria Santos'
  },
  {
    id: 'if_3',
    patientId: '2',
    patient: 'Anna Cruz',
    sharedWith: 'San Pedro Health Center',
    sharedBy: 'Montes Medical Clinic',
    dateShared: '2024-12-28',
    status: 'active',
    purpose: 'Continuity of care coordination',
    gestationalAge: '32 weeks',
    lastUpdate: '2024-12-29',
    accessLevel: 'write',
    expiryDate: '2025-06-28',
    senderName: 'Dr. Julian Montes',
    recipientName: 'Midwife Rosa Fernandez',
    requestedBy: 'Midwife Rosa Fernandez'
  },
  {
    id: 'if_2',
    patientId: '4',
    patient: 'Carmen Reyes',
    sharedWith: 'Montes Medical Clinic',
    sharedBy: 'Puerto Princesa General Hospital',
    dateShared: '2024-12-15',
    status: 'active',
    purpose: 'Specialist consultation for high-risk pregnancy',
    gestationalAge: '36 weeks',
    lastUpdate: '2025-01-02',
    accessLevel: 'full',
    expiryDate: '2025-04-15',
    senderName: 'Dr. Juan Dela Cruz',
    recipientName: 'Dr. Julian Montes',
    requestedBy: 'Dr. Julian Montes'
  },
  {
    id: 'if_4',
    patientId: '12',
    patient: 'Diana Perez',
    sharedWith: 'Montes Medical Clinic',
    sharedBy: 'Puerto Princesa General Hospital',
    dateShared: '2025-01-12',
    status: 'active',
    purpose: 'Specialist Consultation',
    gestationalAge: '34 weeks',
    lastUpdate: '2025-01-12',
    accessLevel: 'full',
    expiryDate: '2025-02-12',
    senderName: 'Dr. Juan Dela Cruz',
    recipientName: 'Dr. Julian Montes',
    requestedBy: 'Dr. Julian Montes'
  }
];

// Utility functions to calculate consistent statistics
export const calculateDashboardStats = (userType: 'bhw' | 'clinic' | 'hospital' = 'clinic') => {
  const totalPatients = centralPatientData.length;
  const activePregnancies = centralPatientData.filter(p => p.gestationalWeek < 40).length;
  const highRiskPatients = centralPatientData.filter(p => p.riskLevel === 'high').length;
  // Use consistent missed appointments count from appointment data
  const missedAppointments = getMissedAppointmentsData().length;
  const completedVisits = centralPatientData.filter(p => p.appointmentStatus === 'completed').length;
  
  // Calculate ANC coverage based on completed visits vs total expected visits
  const ancCoverage = Math.round((completedVisits / totalPatients) * 100);
  
  // Get upcoming appointments (next 7 days)
  const today = new Date();
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  const upcomingAppointments = centralPatientData.filter(p => {
    if (!p.nextAppointment) return false;
    const appointmentDate = new Date(p.nextAppointment);
    return appointmentDate >= today && appointmentDate <= nextWeek;
  }).length;

  // Adjust stats based on user type (BHW sees subset)
  if (userType === 'bhw') {
    const bhwMultiplier = 0.3; // BHW sees about 30% of total patients
    return {
      totalPatients: Math.round(totalPatients * bhwMultiplier),
      activePregnancies: Math.round(activePregnancies * bhwMultiplier),
      missedAppointments: Math.round(missedAppointments * bhwMultiplier),
      upcomingAppointments: Math.round(upcomingAppointments * bhwMultiplier),
      completedVisits: Math.round(completedVisits * bhwMultiplier),
      ancCoverage: ancCoverage - 5 // BHW areas typically have slightly lower coverage
    };
  }

  return {
    totalPatients,
    activePregnancies,
    missedAppointments,
    upcomingAppointments,
    completedVisits,
    ancCoverage
  };
};

export const calculateBarangayStats = (): BarangayStats[] => {
  const barangayMap = new Map<string, BarangayStats>();
  
  centralPatientData.forEach(patient => {
    if (!barangayMap.has(patient.barangay)) {
      barangayMap.set(patient.barangay, {
        name: patient.barangay,
        patientCount: 0,
        highRiskCount: 0,
        averageGestationalWeek: 0,
        recentlyActive: 0,
        ancCoverage: 0,
        missedAppointments: 0
      });
    }
    
    const stats = barangayMap.get(patient.barangay)!;
    stats.patientCount++;
    
    if (patient.riskLevel === 'high') stats.highRiskCount++;
    // Count missed appointments from appointment data for consistency
    const patientMissedAppointments = getMissedAppointmentsData().filter(apt => apt.patientId === patient.id).length;
    stats.missedAppointments += patientMissedAppointments;
    
    // Check if recently active (within last 7 days)
    const lastVisitDate = new Date(patient.lastVisit);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    if (lastVisitDate >= weekAgo) stats.recentlyActive++;
  });

  // Calculate averages and coverage
  barangayMap.forEach((stats, barangay) => {
    const barangayPatients = centralPatientData.filter(p => p.barangay === barangay);
    const totalWeeks = barangayPatients.reduce((sum, p) => sum + p.gestationalWeek, 0);
    stats.averageGestationalWeek = Math.round(totalWeeks / barangayPatients.length);
    
    const completedInBarangay = barangayPatients.filter(p => p.appointmentStatus === 'completed').length;
    stats.ancCoverage = Math.round((completedInBarangay / barangayPatients.length) * 100);
  });

  return Array.from(barangayMap.values()).sort((a, b) => b.patientCount - a.patientCount);
};

export const calculateTrimesterDistribution = () => {
  const trimester1 = centralPatientData.filter(p => p.trimester === 1).length;
  const trimester2 = centralPatientData.filter(p => p.trimester === 2).length;
  const trimester3 = centralPatientData.filter(p => p.trimester === 3).length;
  
  return [
    { name: '1st Trimester', value: trimester1, color: '#8884d8' },
    { name: '2nd Trimester', value: trimester2, color: '#82ca9d' },
    { name: '3rd Trimester', value: trimester3, color: '#ffc658' }
  ];
};

export const calculateRiskDistribution = () => {
  const lowRisk = centralPatientData.filter(p => p.riskLevel === 'low').length;
  const mediumRisk = centralPatientData.filter(p => p.riskLevel === 'medium').length;
  const highRisk = centralPatientData.filter(p => p.riskLevel === 'high').length;
  
  return [
    { name: 'Low Risk', value: lowRisk, color: '#22c55e' },
    { name: 'Medium Risk', value: mediumRisk, color: '#f59e0b' },
    { name: 'High Risk', value: highRisk, color: '#ef4444' }
  ];
};

export const getUpcomingAppointments = () => {
  const today = new Date();
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  
  return getUpcomingAppointmentsData()
    .filter(apt => {
      const appointmentDate = new Date(apt.date);
      return appointmentDate >= today && appointmentDate <= nextWeek;
    })
    .map(apt => ({
      id: apt.id,
      patient: apt.patient,
      time: apt.time,
      type: apt.type,
      status: apt.status === 'confirmed' ? 'confirmed' : 'pending'
    }))
    .slice(0, 5); // Limit to 5 appointments
};

export const getRecentActivity = () => {
  // Recent activities performed by Dr. Julian Montes (curated)
  const activities = [
    { id: 'act_1', patient: 'Maria Anne Gabuco', action: 'Updated health record', date: '2025-11-30', status: 'completed', actor: 'Dr. Julian Montes' },
    { id: 'act_2', patient: 'System', action: 'Exported report', date: '2025-11-29', status: 'completed', actor: 'Dr. Julian Montes' },
    { id: 'act_3', patient: 'Carmen Reyes', action: 'Sent health record', date: '2025-11-28', status: 'completed', actor: 'Dr. Julian Montes' },
    { id: 'act_4', patient: 'Diana Perez', action: 'Received health record', date: '2025-11-27', status: 'completed', actor: 'Dr. Julian Montes' }
  ];

  return activities.map(a => ({
    id: a.id,
    patient: a.patient,
    action: a.action,
    time: getTimeAgo(a.date),
    status: a.status,
    actor: a.actor
  }));
};

const getTimeAgo = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 24) {
    return `${diffInHours} hours ago`;
  } else {
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays === 1 ? '' : 's'} ago`;
  }
};

// Appointment management functions
export const getUpcomingAppointmentsData = () => {
  // Compare dates using YYYY-MM-DD string so same-day appointments are included
  const todayString = new Date().toISOString().split('T')[0];

  return centralAppointmentData.filter(apt => {
    // apt.date is stored as YYYY-MM-DD (no time); compare lexicographically
    const aptDateString = apt.date;
    return aptDateString >= todayString && apt.status !== 'completed' && apt.status !== 'missed';
  });
};

export const getTodaysAppointments = () => {
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];
  
  return centralAppointmentData.filter(apt => apt.date === todayString);
};

export const getPastAppointmentsData = () => {
  const today = new Date();
  
  return centralAppointmentData.filter(apt => {
    const appointmentDate = new Date(apt.date);
    return appointmentDate < today && apt.status === 'completed';
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // Most recent first
};

export const getMissedAppointmentsData = () => {
  const today = new Date();
  
  return centralAppointmentData.filter(apt => {
    const appointmentDate = new Date(apt.date);
    return appointmentDate < today && apt.status === 'missed';
  }).map(apt => {
    const appointmentDate = new Date(apt.date);
    const today = new Date();
    const daysMissed = Math.floor((today.getTime() - appointmentDate.getTime()) / (1000 * 60 * 60 * 24));
    
    return {
      ...apt,
      originalDate: apt.date,
      originalTime: apt.time,
      daysMissed: Math.min(daysMissed, 7), // Limit to 7 days maximum
      rescheduled: false
    };
  });
};

export const getAppointmentsForDate = (date: Date) => {
  const dateString = date.toISOString().split('T')[0];
  return centralAppointmentData.filter(apt => apt.date === dateString);
};

// Patient management functions
export const getPatientById = (id: string) => {
  const patient = centralPatientData.find(patient => patient.id === id);
  // Ensure all patients have required arrays
  if (patient && !patient.visits) {
    patient.visits = [];
  }
  if (patient && !patient.labResults) {
    patient.labResults = [];
  }
  return patient;
};

export const getPatientsByBarangay = (barangay: string) => {
  return centralPatientData.filter(patient => patient.barangay === barangay);
};

export const getHighRiskPatients = () => {
  return centralPatientData.filter(patient => patient.riskLevel === 'high');
};

export const getPatientsNeedingFollowUp = () => {
  const twoWeeksAgo = new Date();
  twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
  
  return centralPatientData.filter(patient => {
    const lastVisitDate = new Date(patient.lastVisit);
    return lastVisitDate < twoWeeksAgo;
  });
};

// Inter-facility portal functions
export const getSharedRecords = () => {
  return centralInterFacilityData.filter(record => record.status === 'active');
};

export const getRecordsSharedByFacility = (facilityName: string) => {
  return centralInterFacilityData.filter(record => 
    record.sharedBy === facilityName && record.status === 'active'
  );
};

export const getRecordsSharedWithFacility = (facilityName: string) => {
  return centralInterFacilityData.filter(record => 
    record.sharedWith === facilityName && record.status === 'active'
  );
};

export const getExpiringRecords = () => {
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
  
  return centralInterFacilityData.filter(record => {
    const expiryDate = new Date(record.expiryDate);
    return expiryDate <= thirtyDaysFromNow && record.status === 'active';
  });
};