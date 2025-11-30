import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [formData, setFormData] = useState({
    phoneOrEmail: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.phoneOrEmail) {
      newErrors.phoneOrEmail = t('auth.required');
    }

    if (!formData.password) {
      newErrors.password = t('auth.required');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Mock user data - in real app, this would come from API
      const mockUser = {
        id: '1',
        name: 'Test User',
        age: 30,
        email: formData.phoneOrEmail.includes('@') ? formData.phoneOrEmail : '',
        phone: formData.phoneOrEmail.includes('@') ? '' : formData.phoneOrEmail,
        district: 'ঢাকা',
        patientId: 'PAT-12345',
      };
      
      login(mockUser);
      setLoading(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-emerald-50 py-12 px-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">EC</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2 font-bengali">
            {t('auth.login')}
          </h1>
          <p className="text-gray-600 font-bengali">
            আপনার অ্যাকাউন্টে প্রবেশ করুন
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label={t('auth.phoneOrEmail')}
            type="text"
            value={formData.phoneOrEmail}
            onChange={(e) =>
              setFormData({ ...formData, phoneOrEmail: e.target.value })
            }
            error={errors.phoneOrEmail}
            placeholder="01XXXXXXXXX বা example@email.com"
          />

          <Input
            label={t('auth.password')}
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            error={errors.password}
            placeholder="••••••••"
          />

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? t('common.loading') : t('auth.login')}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 font-bengali">
            {t('auth.alreadyHaveAccount')}{' '}
            <Link
              to="/register"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              {t('auth.register')}
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}

