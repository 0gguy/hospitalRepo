import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import {
  Calendar,
  FileText,
  Heart,
  Droplet,
  ClipboardList,
} from 'lucide-react';

export default function Dashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const features = [
    {
      id: 'queue',
      title: t('dashboard.features.queue.title'),
      description: t('dashboard.features.queue.description'),
      icon: Calendar,
      route: '/appointments',
      color: 'from-primary-500 to-primary-600',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
    },
    {
      id: 'rareCases',
      title: t('dashboard.features.rareCases.title'),
      description: t('dashboard.features.rareCases.description'),
      icon: FileText,
      route: '/rare-cases',
      color: 'from-emerald-500 to-emerald-600',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80',
    },
    {
      id: 'icu',
      title: t('dashboard.features.icu.title'),
      description: t('dashboard.features.icu.description'),
      icon: Heart,
      route: '/icu-tracker',
      color: 'from-red-500 to-red-600',
      image: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=800&q=80',
    },
    {
      id: 'blood',
      title: t('dashboard.features.blood.title'),
      description: t('dashboard.features.blood.description'),
      icon: Droplet,
      route: '/blood-system',
      color: 'from-pink-500 to-pink-600',
      image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80',
    },
    {
      id: 'prescription',
      title: t('dashboard.features.prescription.title'),
      description: t('dashboard.features.prescription.description'),
      icon: ClipboardList,
      route: '/patient-history',
      color: 'from-blue-500 to-blue-600',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&q=80',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-primary-500 to-emerald-500 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2 font-bengali">
          {t('dashboard.welcome')}, {user?.name}
        </h1>
        <p className="text-xl text-white/90 font-bengali">
          আপনার স্বাস্থ্যসেবা ব্যবস্থাপনা কেন্দ্র
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card
              key={feature.id}
              onClick={() => navigate(feature.route)}
              hover
              className="overflow-hidden"
            >
              <div
                className="h-48 bg-cover bg-center rounded-t-xl mb-4 relative"
                style={{ backgroundImage: `url(${feature.image})` }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                <div
                  className={`absolute top-4 right-4 w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 font-bengali">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm font-bengali">
                {feature.description}
              </p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

