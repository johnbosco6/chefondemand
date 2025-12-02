'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FaUser, FaEnvelope, FaLock, FaPhone } from 'react-icons/fa';

export default function SignupPage() {
    const t = useTranslations('Auth');
    const router = useRouter();
    const { signup } = useAuth();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [terms, setTerms] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!terms) {
            setError(t('signup.termsError'));
            return;
        }

        setLoading(true);
        const result = await signup(name, email, password, phone);

        if (result.success) {
            router.push('/pl');
        } else {
            setError(result.error || 'Signup failed');
        }

        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-warm-charcoal text-white">
            <Navbar />

            <section className="py-20 container mx-auto px-4">
                <div className="max-w-md mx-auto">
                    <div className="glass-card p-8 rounded-2xl">
                        <h1 className="text-3xl font-bold text-center mb-2">{t('signup.title')}</h1>
                        <p className="text-gray-400 text-center mb-8">{t('signup.subtitle')}</p>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 mb-6 text-red-200">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('signup.name')}</label>
                                <div className="relative">
                                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white focus:border-rich-orange outline-none"
                                        placeholder="Jan Kowalski"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('signup.email')}</label>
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
                                <label className="text-gray-300 text-sm">{t('signup.phone')}</label>
                                <div className="relative">
                                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white focus:border-rich-orange outline-none"
                                        placeholder="+48 123 456 789"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('signup.password')}</label>
                                <div className="relative">
                                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        minLength={6}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white focus:border-rich-orange outline-none"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <p className="text-xs text-gray-500">{t('signup.passwordHint')}</p>
                            </div>

                            <label className="flex items-start space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={terms}
                                    onChange={(e) => setTerms(e.target.checked)}
                                    className="mt-1 form-checkbox text-rich-orange rounded focus:ring-0"
                                />
                                <span className="text-sm text-gray-400">
                                    {t('signup.terms')}{' '}
                                    <Link href="#" className="text-rich-orange hover:text-rich-orange-light">
                                        {t('signup.termsLink')}
                                    </Link>
                                </span>
                            </label>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-rich-orange text-warm-charcoal font-bold py-3 rounded-lg hover:bg-rich-orange-light transition-all disabled:opacity-50"
                            >
                                {loading ? t('signup.loading') : t('signup.submit')}
                            </button>
                        </form>

                        <p className="text-center text-gray-400 mt-8">
                            {t('signup.hasAccount')}{' '}
                            <Link href="/pl/auth/login" className="text-rich-orange hover:text-rich-orange-light font-bold">
                                {t('signup.loginLink')}
                            </Link>
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
