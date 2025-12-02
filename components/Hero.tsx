'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { FiSearch } from 'react-icons/fi';

export default function Hero() {
    const t = useTranslations('Hero');

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero-image.png"
                    alt="Culinary Experience"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-warm-charcoal/70 to-warm-charcoal/90" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
                    {t('title')}
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto animate-slide-up">
                    {t('subtitle')}
                </p>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto mb-12 relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <div className="glass-card rounded-full p-2 flex items-center">
                        <FiSearch className="text-2xl text-gray-400 ml-4" />
                        <input
                            type="text"
                            placeholder={t('searchPlaceholder')}
                            className="w-full bg-transparent border-none text-white placeholder-gray-400 px-4 py-2 focus:outline-none text-lg"
                        />
                        <button className="bg-rich-orange text-warm-charcoal font-bold py-3 px-8 rounded-full hover:bg-rich-orange-light hover:scale-105 transition-all duration-300 shadow-lg shadow-rich-orange/30">
                            {t('cta')}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
