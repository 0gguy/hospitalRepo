import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { ClipboardList, Calendar, FileText, TestTube, User } from 'lucide-react';
import type { PatientHistory, Prescription, TestResult, Appointment } from '@/types';

// Mock data
const mockPrescriptions: Prescription[] = [
  {
    id: '1',
    doctorName: 'ডা. আহমেদ হাসান',
    date: '2024-01-10',
    diagnosis: 'হাইপারটেনশন',
    medicines: ['Amlodipine 5mg', 'Losartan 50mg'],
    tests: ['Blood Pressure', 'ECG'],
    notes: 'নিয়মিত ওষুধ সেবন করুন এবং মাসে একবার চেকআপ করুন।',
  },
  {
    id: '2',
    doctorName: 'ডা. ফাতেমা খাতুন',
    date: '2023-12-15',
    diagnosis: 'সর্দি-কাশি',
    medicines: ['Paracetamol 500mg', 'Cough Syrup'],
    tests: [],
    notes: 'পর্যাপ্ত বিশ্রাম নিন এবং প্রচুর পানি পান করুন।',
  },
];

const mockTestResults: TestResult[] = [
  {
    id: '1',
    testName: 'Complete Blood Count (CBC)',
    date: '2024-01-10',
    results: 'সব পরীক্ষা স্বাভাবিক',
    hospital: 'ঢাকা মেডিকেল কলেজ হাসপাতাল',
  },
  {
    id: '2',
    testName: 'ECG',
    date: '2024-01-10',
    results: 'স্বাভাবিক',
    hospital: 'ঢাকা মেডিকেল কলেজ হাসপাতাল',
  },
];

const mockVisits: Appointment[] = [
  {
    id: '1',
    doctorId: '1',
    doctorName: 'ডা. আহমেদ হাসান',
    date: '2024-01-10',
    time: '10:00',
    queueNumber: 5,
    status: 'completed',
  },
  {
    id: '2',
    doctorId: '2',
    doctorName: 'ডা. ফাতেমা খাতুন',
    date: '2023-12-15',
    time: '14:00',
    queueNumber: 3,
    status: 'completed',
  },
];

export default function PatientHistory() {
  const { t } = useTranslation();
  const { user } = useAuthStore();

  if (!user?.nid) {
    return (
      <div className="space-y-6">
        <Card className="bg-yellow-50 border-2 border-yellow-200">
          <div className="text-center py-8">
            <FileText className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2 font-bengali">
              {t('prescription.nidRequired')}
            </h2>
            <p className="text-gray-600 font-bengali">
              এই ফিচার ব্যবহার করতে আপনার অ্যাকাউন্টে জাতীয় পরিচয়পত্র নম্বর যোগ করুন।
            </p>
          </div>
        </Card>
      </div>
    );
  }

  const diagnoses = Array.from(
    new Set(mockPrescriptions.map((p) => p.diagnosis))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 font-bengali">
            {t('prescription.title')}
          </h1>
          {user.patientId && (
            <p className="text-gray-600 mt-2 font-bengali">
              রোগী আইডি: <span className="font-semibold">{user.patientId}</span>
            </p>
          )}
        </div>
      </div>

      {/* Diagnoses */}
      <Card>
        <div className="flex items-center mb-4">
          <FileText className="w-6 h-6 text-primary-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-800 font-bengali">
            {t('prescription.diagnoses')}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {diagnoses.map((diagnosis, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-primary-100 text-primary-800 rounded-lg font-bengali"
            >
              {diagnosis}
            </span>
          ))}
        </div>
      </Card>

      {/* Prescriptions */}
      <div>
        <div className="flex items-center mb-4">
          <ClipboardList className="w-6 h-6 text-emerald-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-800 font-bengali">
            {t('prescription.previousPrescriptions')}
          </h2>
        </div>
        <div className="space-y-4">
          {mockPrescriptions.map((prescription) => (
            <Card key={prescription.id}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1 font-bengali">
                    {prescription.doctorName}
                  </h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{prescription.date}</span>
                  </div>
                </div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-sm font-bengali">
                  {prescription.diagnosis}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2 font-bengali">
                    {t('prescription.medicines')}:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 font-bengali">
                    {prescription.medicines.map((medicine, index) => (
                      <li key={index}>{medicine}</li>
                    ))}
                  </ul>
                </div>

                {prescription.tests.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2 font-bengali">
                      {t('prescription.tests')}:
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-600 font-bengali">
                      {prescription.tests.map((test, index) => (
                        <li key={index}>{test}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {prescription.notes && (
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2 font-bengali">
                      {t('prescription.notes')}:
                    </h4>
                    <p className="text-gray-600 font-bengali">{prescription.notes}</p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Test Results */}
      <div>
        <div className="flex items-center mb-4">
          <TestTube className="w-6 h-6 text-blue-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-800 font-bengali">
            {t('prescription.testResults')}
          </h2>
        </div>
        <div className="space-y-4">
          {mockTestResults.map((test) => (
            <Card key={test.id}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 font-bengali">
                    {test.testName}
                  </h3>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{test.date}</span>
                  </div>
                  <p className="text-gray-600 font-bengali">{test.results}</p>
                  <p className="text-sm text-gray-500 mt-2 font-bengali">
                    {test.hospital}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Visits */}
      <div>
        <div className="flex items-center mb-4">
          <User className="w-6 h-6 text-purple-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-800 font-bengali">
            {t('prescription.visits')}
          </h2>
        </div>
        <div className="space-y-4">
          {mockVisits.map((visit) => (
            <Card key={visit.id}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1 font-bengali">
                    {visit.doctorName}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{visit.date}</span>
                    </div>
                    <div className="flex items-center">
                      <span>{visit.time}</span>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-bengali">
                      {visit.status}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

