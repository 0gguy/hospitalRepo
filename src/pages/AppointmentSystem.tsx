import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Calendar, Clock, User, BookOpen } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import type { Doctor, Appointment } from '@/types';

// Mock data
const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'ডা. আহমেদ হাসান',
    qualifications: 'MBBS, FCPS (Medicine)',
    specialization: 'হৃদরোগ বিশেষজ্ঞ',
    visitHours: 'সকাল ৯টা - দুপুর ২টা',
    availableDates: ['2024-01-15', '2024-01-16', '2024-01-17'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80',
  },
  {
    id: '2',
    name: 'ডা. ফাতেমা খাতুন',
    qualifications: 'MBBS, MD (Pediatrics)',
    specialization: 'শিশু বিশেষজ্ঞ',
    visitHours: 'বিকাল ৩টা - সন্ধ্যা ৭টা',
    availableDates: ['2024-01-15', '2024-01-18', '2024-01-19'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80',
  },
  {
    id: '3',
    name: 'ডা. রহমান আলী',
    qualifications: 'MBBS, MS (Surgery)',
    specialization: 'সার্জারি বিশেষজ্ঞ',
    visitHours: 'সকাল ১০টা - দুপুর ১টা',
    availableDates: ['2024-01-16', '2024-01-17', '2024-01-20'],
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80',
  },
];

export default function AppointmentSystem() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [queueNumber, setQueueNumber] = useState<number | null>(null);

  const filteredDoctors = mockDoctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBookAppointment = () => {
    if (!selectedDate || !selectedTime) return;
    
    // Simulate booking
    const newQueueNumber = Math.floor(Math.random() * 20) + 1;
    setQueueNumber(newQueueNumber);
    setShowBookingModal(false);
    
    // Show success message
    setTimeout(() => {
      setQueueNumber(null);
      setSelectedDoctor(null);
      setSelectedDate('');
      setSelectedTime('');
    }, 5000);
  };

  const availableTimes = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 font-bengali">
          {t('appointment.title')}
        </h1>
      </div>

      {queueNumber && (
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2 font-bengali">
              {t('appointment.yourQueueNumber')}: {queueNumber}
            </h2>
            <p className="text-emerald-50 font-bengali">
              আপনার অ্যাপয়েন্টমেন্ট নিশ্চিত করা হয়েছে
            </p>
          </div>
        </Card>
      )}

      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          placeholder={t('appointment.searchDoctor')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-12"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} hover>
            <div
              className="h-48 bg-cover bg-center rounded-lg mb-4"
              style={{ backgroundImage: `url(${doctor.image})` }}
            />
            <h3 className="text-xl font-bold text-gray-800 mb-2 font-bengali">
              {doctor.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2 font-bengali">
              {doctor.specialization}
            </p>
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <User className="w-4 h-4 mr-2" />
                <span className="font-bengali">{doctor.qualifications}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 mr-2" />
                <span className="font-bengali">{doctor.visitHours}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="font-bengali">
                  {doctor.availableDates.length} {t('appointment.availableDates')}
                </span>
              </div>
            </div>
            <Button
              onClick={() => {
                setSelectedDoctor(doctor);
                setShowBookingModal(true);
              }}
              className="w-full"
            >
              {t('appointment.bookAppointment')}
            </Button>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <Card>
          <p className="text-center text-gray-600 font-bengali">
            {t('appointment.noDoctors')}
          </p>
        </Card>
      )}

      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title={t('appointment.bookAppointment')}
      >
        {selectedDoctor && (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2 font-bengali">
                {selectedDoctor.name}
              </h3>
              <p className="text-sm text-gray-600 font-bengali">
                {selectedDoctor.specialization}
              </p>
            </div>

            <Select
              label={t('appointment.availableDates')}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              options={selectedDoctor.availableDates.map((date) => ({
                value: date,
                label: date,
              }))}
            />

            <Select
              label="সময়"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              options={availableTimes.map((time) => ({
                value: time,
                label: time,
              }))}
            />

            <div className="flex space-x-4">
              <Button
                variant="outline"
                onClick={() => setShowBookingModal(false)}
                className="flex-1"
              >
                {t('common.cancel')}
              </Button>
              <Button
                onClick={handleBookAppointment}
                className="flex-1"
                disabled={!selectedDate || !selectedTime}
              >
                {t('common.confirm')}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

