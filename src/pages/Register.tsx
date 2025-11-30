import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';
import { BANGLADESH_DISTRICTS } from '@/utils/bdDistricts';

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    nid: '',
    phone: '',
    district: '',
    password: '',
    retypePassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = t('auth.required');
    }

    if (!formData.age || parseInt(formData.age) < 1) {
      newErrors.age = t('auth.required');
    }

    if (!formData.email.trim()) {
      newErrors.email = t('auth.required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('auth.invalidEmail');
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t('auth.required');
    } else if (!/^01[3-9]\d{8}$/.test(formData.phone)) {
      newErrors.phone = t('auth.invalidPhone');
    }

    if (!formData.district) {
      newErrors.district = t('auth.required');
    }

    if (!formData.password) {
      newErrors.password = t('auth.required');
    } else if (formData.password.length < 6) {
      newErrors.password = 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে';
    }

    if (formData.password !== formData.retypePassword) {
      newErrors.retypePassword = t('auth.passwordMismatch');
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
      const newUser = {
        id: Date.now().toString(),
        name: formData.name,
        age: parseInt(formData.age),
        email: formData.email,
        nid: formData.nid || undefined,
        phone: formData.phone,
        district: formData.district,
        patientId: formData.nid ? `PAT-${formData.nid.slice(-6)}` : undefined,
      };
      
      login(newUser);
      setLoading(false);
      navigate('/');
    }, 1000);
  };

  const districtOptions = BANGLADESH_DISTRICTS.map((district) => ({
    value: district,
    label: district,
  }));

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-emerald-50 py-12 px-4">
      <Card className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">EC</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2 font-bengali">
            {t('auth.register')}
          </h1>
          <p className="text-gray-600 font-bengali">
            নতুন অ্যাকাউন্ট তৈরি করুন
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label={t('auth.name')}
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              error={errors.name}
            />

            <Input
              label={t('auth.age')}
              type="number"
              value={formData.age}
              onChange={(e) =>
                setFormData({ ...formData, age: e.target.value })
              }
              error={errors.age}
            />
          </div>

          <Input
            label={t('auth.email')}
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            error={errors.email}
          />

          <Input
            label={t('auth.nid')}
            type="text"
            value={formData.nid}
            onChange={(e) =>
              setFormData({ ...formData, nid: e.target.value })
            }
            error={errors.nid}
            placeholder="ঐচ্ছিক"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label={t('auth.phone')}
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              error={errors.phone}
              placeholder="01XXXXXXXXX"
            />

            <Select
              label={t('auth.district')}
              value={formData.district}
              onChange={(e) =>
                setFormData({ ...formData, district: e.target.value })
              }
              options={districtOptions}
              error={errors.district}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label={t('auth.password')}
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              error={errors.password}
            />

            <Input
              label={t('auth.retypePassword')}
              type="password"
              value={formData.retypePassword}
              onChange={(e) =>
                setFormData({ ...formData, retypePassword: e.target.value })
              }
              error={errors.retypePassword}
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? t('common.loading') : t('auth.createAccount')}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 font-bengali">
            {t('auth.alreadyHaveAccount')}{' '}
            <Link
              to="/login"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              {t('auth.loginHere')}
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}

