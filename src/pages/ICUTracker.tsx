import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, MapPin, Phone, Bed } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import type { Hospital } from '@/types';

// Mock data
const mockHospitals: Hospital[] = [
  {
    id: '1',
    name: 'ঢাকা মেডিকেল কলেজ হাসপাতাল',
    totalIcuBeds: 50,
    availableIcuBeds: 12,
    address: 'ঢাকা-১০০০',
    contact: '02-9661061',
    district: 'ঢাকা',
  },
  {
    id: '2',
    name: 'বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয়',
    totalIcuBeds: 80,
    availableIcuBeds: 25,
    address: 'শাহবাগ, ঢাকা',
    contact: '02-8610791',
    district: 'ঢাকা',
  },
  {
    id: '3',
    name: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল',
    totalIcuBeds: 40,
    availableIcuBeds: 8,
    address: 'চট্টগ্রাম-৪০০০',
    contact: '031-619999',
    district: 'চট্টগ্রাম',
  },
  {
    id: '4',
    name: 'সিলেট এম.এ.জি. ওসমানী মেডিকেল কলেজ হাসপাতাল',
    totalIcuBeds: 35,
    availableIcuBeds: 15,
    address: 'সিলেট-৩১০০',
    contact: '0821-710101',
    district: 'সিলেট',
  },
];

export default function ICUTracker() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [hospitals, setHospitals] = useState<Hospital[]>(mockHospitals);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHospitals((prev) =>
        prev.map((hospital) => ({
          ...hospital,
          availableIcuBeds: Math.max(
            0,
            hospital.availableIcuBeds + Math.floor(Math.random() * 3) - 1
          ),
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredHospitals = hospitals.filter(
    (hospital) =>
      hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hospital.district.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAvailabilityColor = (available: number, total: number) => {
    const percentage = (available / total) * 100;
    if (percentage > 50) return 'text-emerald-600';
    if (percentage > 20) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 font-bengali">
          {t('icu.title')}
        </h1>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          placeholder={t('icu.searchHospital')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-12"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredHospitals.map((hospital) => (
          <Card key={hospital.id} hover>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2 font-bengali">
                  {hospital.name}
                </h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm font-bengali">{hospital.address}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  <span className="text-sm">{hospital.contact}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Bed className="w-5 h-5 text-primary-600 mr-2" />
                  <span className="text-sm text-gray-600 font-bengali">
                    {t('icu.totalBeds')}
                  </span>
                </div>
                <span className="font-semibold text-gray-800">
                  {hospital.totalIcuBeds}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 font-bengali">
                  {t('icu.availableNow')}
                </span>
                <span
                  className={`font-bold text-lg ${getAvailabilityColor(
                    hospital.availableIcuBeds,
                    hospital.totalIcuBeds
                  )}`}
                >
                  {hospital.availableIcuBeds}
                </span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    hospital.availableIcuBeds / hospital.totalIcuBeds > 0.5
                      ? 'bg-emerald-500'
                      : hospital.availableIcuBeds / hospital.totalIcuBeds > 0.2
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                  style={{
                    width: `${(hospital.availableIcuBeds / hospital.totalIcuBeds) * 100}%`,
                  }}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredHospitals.length === 0 && (
        <Card>
          <p className="text-center text-gray-600 font-bengali">
            {t('common.noData')}
          </p>
        </Card>
      )}
    </div>
  );
}

