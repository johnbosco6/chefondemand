'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useParams } from 'next/navigation';

export default function LocationPage() {
    const params = useParams();
    const slug = params.slug as string;
    const t = useTranslations(`Locations.${slug}`);

    // Fallback for unknown slugs
    if (!['warszawa', 'krakow', 'wroclaw', 'gdansk', 'poznan'].includes(slug)) {
        return (
            <main className="min-h-screen bg-warm-charcoal text-white flex flex-col">
                <Navbar />
                <div className="flex-grow flex items-center justify-center">
                    <h1 className="text-4xl font-bold">Location not found</h1>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-warm-charcoal text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/hero-image.png" // Using generic hero for now
                        alt={t('title')}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-warm-charcoal/70 to-warm-charcoal/90" />
                </div>

                <div className="relative z-10 container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
                        {t('title')}
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto animate-slide-up">
                        {t('description')}
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 container mx-auto px-4">
                <div className="glass-card p-8 rounded-2xl">
                    <h2 className="text-3xl font-bold mb-6 text-rich-orange">
                        Available in {slug.charAt(0).toUpperCase() + slug.slice(1)}
                    </h2>
                    <p className="text-gray-300 mb-8">
                        Find the best private chefs available for booking in {slug.charAt(0).toUpperCase() + slug.slice(1)}.
                    </p>

                    {/* Placeholder for location-based chefs */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white/5 rounded-xl p-6 border border-white/10">
                                <div className="h-48 bg-gray-700 rounded-lg mb-4 animate-pulse" />
                                <div className="h-6 w-3/4 bg-gray-700 rounded mb-2 animate-pulse" />
                                <div className="h-4 w-1/2 bg-gray-700 rounded animate-pulse" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
