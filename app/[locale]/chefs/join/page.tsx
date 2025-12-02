'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChefRegistrationForm from '@/components/ChefRegistrationForm';

export default function JoinPage() {
    const t = useTranslations('Pages.join');

    return (
        <main className="min-h-screen bg-warm-charcoal text-white">
            <Navbar />
            <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/chef-illustration-1.png"
                        alt={t('title')}
                        fill
                        className="object-cover opacity-30"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-warm-charcoal/80 to-warm-charcoal/95" />
                </div>
                <div className="relative z-10 container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in">{t('title')}</h1>
                </div>
            </section>

            <section className="py-10 container mx-auto px-4 -mt-20 relative z-20">
                <ChefRegistrationForm />
            </section>

            <Footer />
        </main>
    );
}
