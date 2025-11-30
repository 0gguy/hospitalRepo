export interface User {
  id: string;
  name: string;
  age: number;
  email: string;
  nid?: string;
  phone: string;
  district: string;
  patientId?: string;
}

export interface Doctor {
  id: string;
  name: string;
  qualifications: string;
  specialization: string;
  visitHours: string;
  availableDates: string[];
  image?: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  queueNumber: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

export interface RareCase {
  id: string;
  title: string;
  description: string;
  images: string[];
  treatment: string;
  doctorName: string;
  date: string;
}

export interface Hospital {
  id: string;
  name: string;
  totalIcuBeds: number;
  availableIcuBeds: number;
  address: string;
  contact: string;
  district: string;
}

export interface BloodBank {
  id: string;
  name: string;
  bloodType: string;
  unitsAvailable: number;
  lastUpdated: string;
  location: string;
  contact: string;
}

export interface Prescription {
  id: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  medicines: string[];
  tests: string[];
  notes: string;
}

export interface TestResult {
  id: string;
  testName: string;
  date: string;
  results: string;
  hospital: string;
}

export interface PatientHistory {
  prescriptions: Prescription[];
  testResults: TestResult[];
  visits: Appointment[];
  diagnoses: string[];
}

export type Language = 'bn' | 'en';

