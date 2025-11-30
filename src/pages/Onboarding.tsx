import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';

export default function Onboarding() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem('hasSeenOnboarding');
    if (seen === 'true') {
      navigate('/login');
    } else {
      setHasSeenOnboarding(true);
    }
  }, [navigate]);

  const handleJoinUs = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    navigate('/register');
  };

  if (!hasSeenOnboarding) {
    return null;
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 font-bengali leading-tight">
          {t('onboarding.title')}
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-bengali text-gray-200">
          {t('onboarding.subtitle')}
        </p>
        <Button
          onClick={handleJoinUs}
          size="lg"
          className="bg-white text-primary-600 hover:bg-gray-100 font-bengali"
        >
          {t('onboarding.joinUs')}
        </Button>
      </div>
    </div>
  );
}

