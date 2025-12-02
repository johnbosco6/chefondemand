'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function StoryPage() {
    const t = useTranslations('Pages.story');

    return (
        <main className="min-h-screen bg-warm-charcoal text-white">
            <Navbar />
            <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/hero-image.png"
                        alt={t('title')}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-warm-charcoal/70 to-warm-charcoal/90" />
                </div>
                <div className="relative z-10 container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold text-white mb-6 animate-fade-in">{t('title')}</h1>
                </div>
            </section>
            <section className="py-20 container mx-auto px-4">
                <div className="glass-card p-8 rounded-2xl max-w-4xl mx-auto">
                    <p className="text-xl text-gray-300 leading-relaxed">{t('content')}</p>
                </div>
            </section>
            <Footer />
        </main>
    );
}
