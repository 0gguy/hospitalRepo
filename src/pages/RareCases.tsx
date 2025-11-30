import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Calendar, User } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import type { RareCase } from '@/types';

// Mock data
const mockRareCases: RareCase[] = [
  {
    id: '1',
    title: 'বিরল হৃদরোগ: ট্রান্সপজিশন অফ গ্রেট আর্টারিজ',
    description: 'একটি বিরল জন্মগত হৃদরোগ যেখানে প্রধান ধমনীগুলো অস্বাভাবিক অবস্থানে থাকে।',
    images: [
      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&q=80',
    ],
    treatment: 'সফলভাবে ওপেন হার্ট সার্জারি করা হয়েছে। রোগী সম্পূর্ণ সুস্থ হয়ে উঠেছেন।',
    doctorName: 'ডা. আহমেদ হাসান',
    date: '2024-01-10',
  },
  {
    id: '2',
    title: 'বিরল নিউরোলজিক্যাল কন্ডিশন: গিলেন-বারে সিনড্রোম',
    description: 'একটি বিরল অটোইমিউন ডিসঅর্ডার যা স্নায়ুতন্ত্রকে আক্রমণ করে।',
    images: [
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80',
    ],
    treatment: 'ইমিউনোগ্লোবুলিন থেরাপি এবং ফিজিওথেরাপির মাধ্যমে সফল চিকিৎসা করা হয়েছে।',
    doctorName: 'ডা. ফাতেমা খাতুন',
    date: '2024-01-08',
  },
  {
    id: '3',
    title: 'বিরল পেডিয়াট্রিক কেস: কাওয়াসাকি ডিজিজ',
    description: 'শিশুদের মধ্যে একটি বিরল ভাস্কুলার ডিসঅর্ডার।',
    images: [
      'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=800&q=80',
    ],
    treatment: 'ইন্ট্রাভেনাস ইমিউনোগ্লোবুলিন এবং অ্যাসপিরিন থেরাপি দিয়ে সফলভাবে চিকিৎসা করা হয়েছে।',
    doctorName: 'ডা. রহমান আলী',
    date: '2024-01-05',
  },
];

export default function RareCases() {
  const { t } = useTranslation();
  const [selectedCase, setSelectedCase] = useState<RareCase | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 font-bengali">
          {t('rareCases.title')}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockRareCases.map((rareCase) => (
          <Card
            key={rareCase.id}
            onClick={() => setSelectedCase(rareCase)}
            hover
            className="overflow-hidden"
          >
            <div
              className="h-48 bg-cover bg-center rounded-lg mb-4"
              style={{ backgroundImage: `url(${rareCase.images[0]})` }}
            />
            <div className="flex items-center mb-2">
              <FileText className="w-5 h-5 text-emerald-600 mr-2" />
              <h3 className="text-xl font-bold text-gray-800 font-bengali">
                {rareCase.title}
              </h3>
            </div>
            <p className="text-gray-600 text-sm mb-4 line-clamp-3 font-bengali">
              {rareCase.description}
            </p>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-1" />
                <span className="font-bengali">{rareCase.doctorName}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{rareCase.date}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={!!selectedCase}
        onClose={() => setSelectedCase(null)}
        title={selectedCase?.title}
        size="xl"
      >
        {selectedCase && (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2 font-bengali">
                বিবরণ
              </h3>
              <p className="text-gray-600 font-bengali">{selectedCase.description}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-2 font-bengali">
                {t('rareCases.howTreated')}
              </h3>
              <p className="text-gray-600 font-bengali">{selectedCase.treatment}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {selectedCase.images.map((image, index) => (
                <div
                  key={index}
                  className="h-48 bg-cover bg-center rounded-lg"
                  style={{ backgroundImage: `url(${image})` }}
                />
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div>
                <span className="text-sm text-gray-600 font-bengali">{t('rareCases.doctor')}: </span>
                <span className="font-semibold font-bengali">{selectedCase.doctorName}</span>
              </div>
              <div>
                <span className="text-sm text-gray-600 font-bengali">{t('rareCases.date')}: </span>
                <span className="font-semibold">{selectedCase.date}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

