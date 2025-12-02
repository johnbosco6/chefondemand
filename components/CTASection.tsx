'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';

export default function CTASection() {
    const t = useTranslations('CTA');

    return (
        <section className="py-20 bg-gradient-to-r from-rich-orange to-rich-orange-light relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full"></div>
                <div className="absolute bottom-10 right-10 w-40 h-40 border-4 border-white rounded-full"></div>
                <div className="absolute top-1/2 left-1/3 w-24 h-24 border-4 border-white rounded-full"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-4xl md:text-5xl font-bold text-warm-charcoal mb-6">
                            {t('title')}
                        </h2>
                        <p className="text-xl text-warm-charcoal-light mb-8 max-w-xl">
                            {t('subtitle')}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <Link
                                href="/pl/chefs"
                                className="px-8 py-4 bg-warm-charcoal text-white font-bold rounded-full hover:bg-warm-charcoal-light transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                            >
                                {t('browseChefs')}
                            </Link>
                            <Link
                                href="/pl/chefs/join"
                                className="px-8 py-4 bg-white text-warm-charcoal font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                            >
                                {t('becomeChef')}
                            </Link>
                        </div>
                    </div>

                    <div className="relative w-full md:w-96 h-96 flex-shrink-0">
                        <Image
                            src="/images/chef-cooking-home.png"
                            alt="Chef cooking"
                            fill
                            className="object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
