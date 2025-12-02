'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function HowItWorks() {
    const t = useTranslations('HowItWorks');

    const steps = [
        {
            number: "01",
            title: t('step1Title'),
            desc: t('step1Desc')
        },
        {
            number: "02",
            title: t('step2Title'),
            desc: t('step2Desc')
        },
        {
            number: "03",
            title: t('step3Title'),
            desc: t('step3Desc')
        }
    ];

    return (
        <section id="how-it-works" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Illustration */}
                    <div className="lg:w-1/2 relative">
                        <div className="relative w-full h-[500px] animate-fade-in">
                            <Image
                                src="/images/chef-illustration-1.png"
                                alt="Chef Illustration"
                                fill
                                className="object-contain drop-shadow-2xl"
                            />
                        </div>
                        {/* Decorative glow behind image */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-rich-orange/10 blur-[100px] -z-10 rounded-full" />
                    </div>

                    {/* Steps */}
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
                            {t('title')}
                        </h2>

                        <div className="space-y-8">
                            {steps.map((step, index) => (
                                <div
                                    key={index}
                                    className="glass-card p-8 rounded-2xl flex items-start hover:bg-white/5 transition-all duration-300"
                                >
                                    <span className="text-5xl font-bold text-rich-orange/20 mr-6 font-mono">
                                        {step.number}
                                    </span>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-2">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-400 text-lg">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
