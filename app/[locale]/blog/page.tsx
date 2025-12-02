'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function BlogPage() {
    const t = useTranslations('Pages.blog');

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
                    <p className="text-xl text-gray-300 leading-relaxed mb-12">{t('content')}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[1, 2].map((i) => (
                            <div key={i} className="bg-white/5 rounded-xl overflow-hidden border border-white/10 hover:border-rich-orange/50 transition-all duration-300">
                                <div className="h-48 bg-gray-700" />
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white mb-2">Delicious Article Title {i}</h3>
                                    <p className="text-gray-400">Short excerpt from the blog post goes here...</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
