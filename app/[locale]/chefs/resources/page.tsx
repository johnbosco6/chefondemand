'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ResourcesPage() {
    const t = useTranslations('Pages.resources');

    return (
        <main className="min-h-screen bg-warm-charcoal text-white">
            <Navbar />
            <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/chef-illustration-2.png"
                        alt={t('title')}
                        fill
                        className="object-cover opacity-50"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-warm-charcoal/80 to-warm-charcoal/95" />
                </div>
                <div className="relative z-10 container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold text-white mb-6 animate-fade-in">{t('title')}</h1>
                </div>
            </section>
            <section className="py-20 container mx-auto px-4">
                <div className="glass-card p-8 rounded-2xl max-w-4xl mx-auto">
                    <p className="text-xl text-gray-300 leading-relaxed mb-8">{t('content')}</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {['Guide 1', 'Guide 2', 'Guide 3'].map((guide, i) => (
                            <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-rich-orange/50 transition-all duration-300 cursor-pointer">
                                <h3 className="font-bold text-rich-orange mb-2">{guide}</h3>
                                <p className="text-sm text-gray-400">Download PDF</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
