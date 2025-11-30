import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Droplet, MapPin, Phone, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import type { BloodBank } from '@/types';

// Mock data
const mockBloodBanks: BloodBank[] = [
  {
    id: '1',
    name: 'ঢাকা রক্ত কেন্দ্র',
    bloodType: 'A+',
    unitsAvailable: 45,
    lastUpdated: '2024-01-14 10:30',
    location: 'ঢাকা-১০০০',
    contact: '01711-234567',
  },
  {
    id: '2',
    name: 'ঢাকা রক্ত কেন্দ্র',
    bloodType: 'B+',
    unitsAvailable: 32,
    lastUpdated: '2024-01-14 09:15',
    location: 'ঢাকা-১০০০',
    contact: '01711-234567',
  },
  {
    id: '3',
    name: 'ঢাকা রক্ত কেন্দ্র',
    bloodType: 'O+',
    unitsAvailable: 58,
    lastUpdated: '2024-01-14 11:00',
    location: 'ঢাকা-১০০০',
    contact: '01711-234567',
  },
  {
    id: '4',
    name: 'চট্টগ্রাম রক্ত কেন্দ্র',
    bloodType: 'A+',
    unitsAvailable: 28,
    lastUpdated: '2024-01-14 08:45',
    location: 'চট্টগ্রাম-৪০০০',
    contact: '01811-345678',
  },
  {
    id: '5',
    name: 'চট্টগ্রাম রক্ত কেন্দ্র',
    bloodType: 'AB+',
    unitsAvailable: 15,
    lastUpdated: '2024-01-14 10:20',
    location: 'চট্টগ্রাম-৪০০০',
    contact: '01811-345678',
  },
  {
    id: '6',
    name: 'সিলেট রক্ত কেন্দ্র',
    bloodType: 'O-',
    unitsAvailable: 8,
    lastUpdated: '2024-01-14 09:30',
    location: 'সিলেট-৩১০০',
    contact: '01911-456789',
  },
];

const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function BloodSystem() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBloodType, setSelectedBloodType] = useState('');

  const filteredBanks = mockBloodBanks.filter((bank) => {
    const matchesSearch =
      bank.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bank.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBloodType = !selectedBloodType || bank.bloodType === selectedBloodType;
    return matchesSearch && matchesBloodType;
  });

  const getBloodTypeColor = (bloodType: string) => {
    const colors: Record<string, string> = {
      'A+': 'bg-red-100 text-red-800',
      'A-': 'bg-red-200 text-red-900',
      'B+': 'bg-blue-100 text-blue-800',
      'B-': 'bg-blue-200 text-blue-900',
      'AB+': 'bg-purple-100 text-purple-800',
      'AB-': 'bg-purple-200 text-purple-900',
      'O+': 'bg-green-100 text-green-800',
      'O-': 'bg-green-200 text-green-900',
    };
    return colors[bloodType] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 font-bengali">
          {t('blood.title')}
        </h1>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder={t('common.search')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12"
          />
        </div>
        <select
          value={selectedBloodType}
          onChange={(e) => setSelectedBloodType(e.target.value)}
          className="px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all duration-200 bg-white"
        >
          <option value="">সব রক্তের গ্রুপ</option>
          {bloodTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBanks.map((bank) => (
          <Card key={bank.id} hover>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800 mb-2 font-bengali">
                  {bank.name}
                </h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm font-bengali">{bank.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  <span className="text-sm">{bank.contact}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 font-bengali">
                  {t('blood.bloodType')}
                </span>
                <span
                  className={`px-3 py-1 rounded-lg font-semibold text-sm ${getBloodTypeColor(
                    bank.bloodType
                  )}`}
                >
                  {bank.bloodType}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Droplet className="w-5 h-5 text-red-600 mr-2" />
                  <span className="text-sm text-gray-600 font-bengali">
                    {t('blood.unitsAvailable')}
                  </span>
                </div>
                <span className="font-bold text-lg text-red-600">
                  {bank.unitsAvailable}
                </span>
              </div>

              <div className="flex items-center text-sm text-gray-500">
                <Clock className="w-4 h-4 mr-2" />
                <span className="font-bengali">
                  {t('blood.lastUpdated')}: {bank.lastUpdated}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredBanks.length === 0 && (
        <Card>
          <p className="text-center text-gray-600 font-bengali">
            {t('common.noData')}
          </p>
        </Card>
      )}
    </div>
  );
}

