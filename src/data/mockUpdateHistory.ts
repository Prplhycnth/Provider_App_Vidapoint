// Mock update history data for patient management view

export interface UpdateHistoryEntry {
  id: string;
  timestamp: string;
  user: {
    name: string;
    role: string;
    facility: string;
  };
  action: string;
  category: 'medical' | 'appointment' | 'lab' | 'prescription' | 'personal' | 'referral';
  field?: string;
  oldValue?: string;
  newValue?: string;
  notes?: string;
}

export const patientUpdateHistory: { [key: string]: UpdateHistoryEntry[] } = {
  // Each patient ID maps to their update history
  "1": [
    {
      id: 'uh1',
      timestamp: '2025-10-27T09:30:00',
      user: {
        name: 'Dr. Julian Montes',
        role: 'OB-GYN',
        facility: 'Montes Medical Clinic'
      },
      category: 'medical',
      action: 'Updated blood pressure reading',
      field: 'Blood Pressure',
      oldValue: '120/80',
      newValue: '118/78',
      notes: 'Blood pressure has improved after lifestyle changes'
    },
    {
      id: 'uh2',
      timestamp: '2025-10-25T14:15:00',
      user: {
        name: 'Dr. Julian Montes',
        role: 'OB-GYN',
        facility: 'Montes Medical Clinic'
      },
      category: 'appointment',
      action: 'Scheduled follow-up appointment',
      field: 'Next Visit',
      newValue: '2025-11-10',
      notes: 'Next prenatal checkup scheduled'
    },
    {
      id: 'uh3',
      timestamp: '2025-10-20T11:00:00',
      user: {
        name: 'Dr. Julian Montes',
        role: 'OB-GYN',
        facility: 'Montes Medical Clinic'
      },
      category: 'lab',
      action: 'Added new lab result',
      field: 'Blood Sugar Test',
      newValue: '90 mg/dL',
      notes: 'Fasting blood sugar within normal range'
    }
  ],
  "2": [
    {
      id: 'uh4',
      timestamp: '2025-10-26T10:45:00',
      user: {
        name: 'Dr. Maria Santos',
        role: 'OB-GYN',
        facility: 'Adventist Hospital Palawan'
      },
      category: 'prescription',
      action: 'Updated medication',
      field: 'Prenatal Vitamins',
      oldValue: 'Once daily',
      newValue: 'Twice daily',
      notes: 'Increased dosage due to slight anemia'
    },
    {
      id: 'uh5',
      timestamp: '2025-10-24T16:20:00',
      user: {
        name: 'Dr. Julian Montes',
        role: 'OB-GYN',
        facility: 'Montes Medical Clinic'
      },
      category: 'personal',
      action: 'Updated contact information',
      field: 'Phone Number',
      oldValue: '09123456789',
      newValue: '09987654321',
      notes: 'Patient requested update to new mobile number'
    }
  ],
  "3": [
    {
      id: 'uh6',
      timestamp: '2025-10-26T11:30:00',
      user: {
        name: 'Dr. Julian Montes',
        role: 'OB-GYN',
        facility: 'Montes Medical Clinic'
      },
      category: 'medical',
      action: 'Added ultrasound results',
      field: 'Ultrasound Scan',
      newValue: 'Normal fetal development at 24 weeks',
      notes: 'All measurements within expected range'
    },
    {
      id: 'uh7',
      timestamp: '2025-10-25T09:15:00',
      user: {
        name: 'Nurse Joy Dela Cruz',
        role: 'Midwife',
        facility: 'Adventist Hospital Palawan'
      },
      category: 'referral',
      action: 'Created specialist referral',
      field: 'Referral',
      newValue: 'Maternal-Fetal Medicine Specialist',
      notes: 'Referred for detailed anatomical scan'
    }
  ]
};