'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { FaCheckCircle, FaHeart, FaStar, FaShieldAlt } from 'react-icons/fa';

export default function WhyChooseUs() {
    const t = useTranslations('WhyChooseUs');

    const benefits = [
        {
            icon: <FaCheckCircle className="text-4xl text-rich-orange" />,
            title: t('verified.title'),
            description: t('verified.desc'),
            image: '/images/chef-cooking-home.png'
        },
        {
            icon: <FaHeart className="text-4xl text-rich-orange" />,
            title: t('personalized.title'),
            description: t('personalized.desc'),
            image: '/images/chef-planning.png'
        },
        {
            icon: <FaStar className="text-4xl text-rich-orange" />,
            title: t('quality.title'),
            description: t('quality.desc'),
            image: '/images/quality-ingredients.png'
        },
        {
            icon: <FaShieldAlt className="text-4xl text-rich-orange" />,
            title: t('safe.title'),
            description: t('safe.desc'),
            image: '/images/family-dining.png'
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-warm-charcoal to-warm-charcoal-light">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in">
                        {t('title')}
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        {t('subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform duration-300 animate-slide-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="flex flex-col md:flex-row items-center gap-6">
                                <div className="relative w-full md:w-48 h-48 flex-shrink-0 rounded-xl overflow-hidden">
                                    <Image
                                        src={benefit.image}
                                        alt={benefit.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1 text-center md:text-left">
                                    <div className="mb-4 flex justify-center md:justify-start">
                                        {benefit.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        {benefit.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
