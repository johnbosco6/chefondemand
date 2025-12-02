'use client';

import { useTranslations } from 'next-intl';
import { FaUsers, FaUtensils, FaStar, FaMapMarkerAlt } from 'react-icons/fa';

export default function Statistics() {
    const t = useTranslations('Statistics');

    const stats = [
        {
            icon: <FaUsers className="text-5xl text-rich-orange mb-4" />,
            number: '500+',
            label: t('chefs')
        },
        {
            icon: <FaUtensils className="text-5xl text-rich-orange mb-4" />,
            number: '10,000+',
            label: t('bookings')
        },
        {
            icon: <FaStar className="text-5xl text-rich-orange mb-4" />,
            number: '4.9',
            label: t('rating')
        },
        {
            icon: <FaMapMarkerAlt className="text-5xl text-rich-orange mb-4" />,
            number: '50+',
            label: t('cities')
        }
    ];

    return (
        <section className="py-20 bg-warm-charcoal-light relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-rich-orange rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rich-orange rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {t('title')}
                    </h2>
                    <p className="text-xl text-gray-300">
                        {t('subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center p-6 glass-card rounded-xl hover:scale-110 transition-transform duration-300 animate-fade-in"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="flex justify-center">
                                {stat.icon}
                            </div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                {stat.number}
                            </div>
                            <div className="text-gray-300 text-sm md:text-base">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
