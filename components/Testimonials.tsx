'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { FiStar } from 'react-icons/fi';

export default function Testimonials() {
    const t = useTranslations('Testimonials');

    const testimonials = [
        {
            id: 1,
            name: "Katarzyna W.",
            role: "Foodie",
            content: "Niesamowite doświadczenie! Szef Marco przygotował kolację, której nigdy nie zapomnę.",
            rating: 5,
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Katarzyna"
        },
        {
            id: 2,
            name: "Piotr N.",
            role: "Business Owner",
            content: "Idealne rozwiązanie na spotkanie biznesowe w domu. Pełen profesjonalizm.",
            rating: 5,
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Piotr"
        },
        {
            id: 3,
            name: "Anna S.",
            role: "Mom of 3",
            content: "W końcu mogłam cieszyć się przyjęciem urodzinowym bez stania w kuchni!",
            rating: 5,
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anna"
        }
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background Illustration */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-10 -z-10 pointer-events-none">
                <Image
                    src="/images/chef-illustration-2.png"
                    alt="Cooking Background"
                    fill
                    className="object-contain object-right"
                />
            </div>

            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-white mb-16 text-center">
                    {t('title')}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="glass-card p-8 rounded-2xl hover:bg-white/5 transition-all duration-300"
                        >
                            <div className="flex items-center mb-6">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 border-2 border-rich-orange">
                                    <Image
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                                    <span className="text-gray-400 text-sm">{testimonial.role}</span>
                                </div>
                            </div>

                            <div className="flex text-rich-orange mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <FiStar key={i} className="fill-current" />
                                ))}
                            </div>

                            <p className="text-gray-300 italic">
                                "{testimonial.content}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
