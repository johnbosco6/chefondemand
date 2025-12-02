'use client';

import { useTranslations } from 'next-intl';
import { FaPizzaSlice, FaWineGlass, FaLeaf, FaUtensils, FaPepperHot } from 'react-icons/fa';
import { GiDumpling } from 'react-icons/gi';

export default function Categories() {
    const t = useTranslations('Categories');

    const categories = [
        { id: 'italian', icon: FaPizzaSlice, label: t('italian') },
        { id: 'french', icon: FaWineGlass, label: t('french') },
        { id: 'asian', icon: FaPepperHot, label: t('asian') },
        { id: 'polish', icon: GiDumpling, label: t('polish') },
        { id: 'vegetarian', icon: FaLeaf, label: t('vegetarian') },
        { id: 'fusion', icon: FaUtensils, label: t('fusion') },
    ];

    return (
        <section className="py-20 bg-warm-charcoal-light/30">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-white mb-12 text-center">
                    {t('title')}
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            className="glass-card p-6 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-rich-orange/50 hover:bg-white/5 transition-all duration-300 group"
                        >
                            <cat.icon className="text-4xl text-gray-400 mb-4 group-hover:text-rich-orange transition-colors duration-300" />
                            <span className="text-white font-medium group-hover:text-rich-orange transition-colors duration-300">
                                {cat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
