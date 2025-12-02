'use client';

import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FaStar, FaUtensils, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';

export default function CuisinePage() {
    const params = useParams();
    const slug = params.slug as string;
    const t = useTranslations(`CuisinePages.${slug}`);
    const tCommon = useTranslations('CuisinePages.common');

    // Mock chef data for each cuisine
    const mockChefs = [
        {
            id: 1,
            name: 'Marco Rossi',
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marco',
            rating: 4.9,
            reviews: 127,
            specialty: t('chefs.0.specialty'),
            location: 'Warszawa',
            priceRange: '200-400 PLN'
        },
        {
            id: 2,
            name: 'Sofia Bianchi',
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia',
            rating: 4.8,
            reviews: 98,
            specialty: t('chefs.1.specialty'),
            location: 'Kraków',
            priceRange: '180-350 PLN'
        },
        {
            id: 3,
            name: 'Giovanni Conti',
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Giovanni',
            rating: 5.0,
            reviews: 156,
            specialty: t('chefs.2.specialty'),
            location: 'Wrocław',
            priceRange: '250-450 PLN'
        }
    ];

    const features = [
        { icon: <FaUtensils />, text: t('features.0') },
        { icon: <FaStar />, text: t('features.1') },
        { icon: <FaHeart />, text: t('features.2') }
    ];

    return (
        <main className="min-h-screen bg-warm-charcoal text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-rich-orange/20 to-transparent"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
                            {t('title')}
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 mb-8">
                            {t('subtitle')}
                        </p>
                        <Link
                            href="/pl/chefs"
                            className="inline-block px-8 py-4 bg-rich-orange text-warm-charcoal font-bold rounded-full hover:bg-rich-orange-light transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                            {tCommon('findChef')}
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Cuisine Section */}
            <section className="py-20 bg-warm-charcoal-light">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-bold mb-8 text-center">{tCommon('aboutTitle')}</h2>
                        <div className="glass-card p-8 rounded-2xl">
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                {t('description')}
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <div className="text-3xl text-rich-orange">{feature.icon}</div>
                                        <span className="text-gray-300">{feature.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Dishes Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-12 text-center">{tCommon('popularDishes')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[0, 1, 2].map((index) => (
                            <div key={index} className="glass-card p-6 rounded-xl hover:scale-105 transition-transform">
                                <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-warm-charcoal-light">
                                    <Image
                                        src={`/images/chef-cooking-home.png`}
                                        alt={t(`dishes.${index}.name`)}
                                        fill
                                        className="object-cover opacity-70"
                                    />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{t(`dishes.${index}.name`)}</h3>
                                <p className="text-gray-400 text-sm">{t(`dishes.${index}.description`)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Available Chefs Section */}
            <section className="py-20 bg-warm-charcoal-light">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-4 text-center">{tCommon('availableChefs')}</h2>
                    <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
                        {tCommon('chefsSubtitle')}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {mockChefs.map((chef) => (
                            <div key={chef.id} className="glass-card p-6 rounded-xl hover:scale-105 transition-transform">
                                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                                    <Image
                                        src={chef.image}
                                        alt={chef.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-center mb-2">{chef.name}</h3>
                                <p className="text-gray-400 text-sm text-center mb-4">{chef.specialty}</p>

                                <div className="flex items-center justify-center space-x-2 mb-3">
                                    <FaStar className="text-rich-orange" />
                                    <span className="font-bold">{chef.rating}</span>
                                    <span className="text-gray-400 text-sm">({chef.reviews} {tCommon('reviews')})</span>
                                </div>

                                <div className="flex items-center justify-center space-x-2 mb-4 text-sm text-gray-400">
                                    <FaMapMarkerAlt className="text-rich-orange" />
                                    <span>{chef.location}</span>
                                </div>

                                <div className="text-center mb-4">
                                    <span className="text-rich-orange font-bold">{chef.priceRange}</span>
                                </div>

                                <Link
                                    href={`/pl/chefs/${chef.id}`}
                                    className="block w-full text-center px-4 py-2 bg-rich-orange text-warm-charcoal font-bold rounded-lg hover:bg-rich-orange-light transition-all"
                                >
                                    {tCommon('viewProfile')}
                                </Link>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            href="/pl/chefs"
                            className="inline-block px-8 py-4 border-2 border-rich-orange text-rich-orange font-bold rounded-full hover:bg-rich-orange hover:text-warm-charcoal transition-all"
                        >
                            {tCommon('viewAllChefs')}
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-rich-orange to-rich-orange-light">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold text-warm-charcoal mb-6">
                        {tCommon('ctaTitle')}
                    </h2>
                    <p className="text-xl text-warm-charcoal-light mb-8 max-w-2xl mx-auto">
                        {tCommon('ctaSubtitle')}
                    </p>
                    <Link
                        href="/pl/chefs"
                        className="inline-block px-8 py-4 bg-warm-charcoal text-white font-bold rounded-full hover:bg-warm-charcoal-light transition-all shadow-lg"
                    >
                        {tCommon('bookNow')}
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
