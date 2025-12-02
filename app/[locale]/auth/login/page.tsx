'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FaEnvelope, FaLock, FaGoogle, FaFacebook } from 'react-icons/fa';

export default function LoginPage() {
    const t = useTranslations('Auth');
    const router = useRouter();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(email, password);

        if (result.success) {
            router.push('/pl');
        } else {
            setError(result.error || 'Login failed');
        }

        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-warm-charcoal text-white">
            <Navbar />

            <section className="py-20 container mx-auto px-4">
                <div className="max-w-md mx-auto">
                    <div className="glass-card p-8 rounded-2xl">
                        <h1 className="text-3xl font-bold text-center mb-2">{t('login.title')}</h1>
                        <p className="text-gray-400 text-center mb-8">{t('login.subtitle')}</p>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 mb-6 text-red-200">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('login.email')}</label>
                                <div className="relative">
                                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white focus:border-rich-orange outline-none"
                                        placeholder="jan@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('login.password')}</label>
                                <div className="relative">
                                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white focus:border-rich-orange outline-none"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input type="checkbox" className="form-checkbox text-rich-orange rounded focus:ring-0" />
                                    <span className="text-sm text-gray-400">{t('login.remember')}</span>
                                </label>
                                <Link href="#" className="text-sm text-rich-orange hover:text-rich-orange-light">
                                    {t('login.forgot')}
                                </Link>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-rich-orange text-warm-charcoal font-bold py-3 rounded-lg hover:bg-rich-orange-light transition-all disabled:opacity-50"
                            >
                                {loading ? t('login.loading') : t('login.submit')}
                            </button>
                        </form>

                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-warm-charcoal-light text-gray-400">{t('login.or')}</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <button className="w-full bg-white/5 border border-white/10 text-white py-3 rounded-lg hover:bg-white/10 transition-all flex items-center justify-center space-x-3">
                                <FaGoogle />
                                <span>{t('login.google')}</span>
                            </button>
                            <button className="w-full bg-white/5 border border-white/10 text-white py-3 rounded-lg hover:bg-white/10 transition-all flex items-center justify-center space-x-3">
                                <FaFacebook />
                                <span>{t('login.facebook')}</span>
                            </button>
                        </div>

                        <p className="text-center text-gray-400 mt-8">
                            {t('login.noAccount')}{' '}
                            <Link href="/pl/auth/signup" className="text-rich-orange hover:text-rich-orange-light font-bold">
                                {t('login.signupLink')}
                            </Link>
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
