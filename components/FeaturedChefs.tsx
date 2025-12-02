'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { FiStar, FiClock, FiDollarSign } from 'react-icons/fi';

const chefs = [
    {
        id: 1,
        name: "Chef Marco Rossi",
        specialty: "Italian Cuisine",
        rating: 4.9,
        reviews: 124,
        price: "$$$",
        image: "/images/chef-illustration-2.png" // Placeholder
    },
    {
        id: 2,
        name: "Chef Anna Kowalska",
        specialty: "Modern Polish",
        rating: 4.8,
        reviews: 98,
        price: "$$",
        image: "/images/chef-illustration-2.png" // Placeholder
    },
    {
        id: 3,
        name: "Chef Kenji Tanaka",
        specialty: "Asian Fusion",
        rating: 5.0,
        reviews: 156,
        price: "$$$$",
        image: "/images/chef-illustration-2.png" // Placeholder
    }
];

export default function FeaturedChefs() {
    const t = useTranslations('Navigation'); // Using generic translations for now

    return (
        <section id="chefs" className="py-20 relative">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-white mb-12 text-center">
                    Featured Chefs
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {chefs.map((chef) => (
                        <div
                            key={chef.id}
                            className="glass-card rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300 group"
                        >
                            <div className="relative h-64 w-full">
                                <Image
                                    src={chef.image}
                                    alt={chef.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center text-rich-orange">
                                    <FiStar className="mr-1 fill-current" />
                                    <span className="text-white font-bold">{chef.rating}</span>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-white mb-2">{chef.name}</h3>
                                <p className="text-rich-orange font-medium mb-4">{chef.specialty}</p>

                                <div className="flex justify-between items-center text-gray-300 text-sm mb-6">
                                    <div className="flex items-center">
                                        <FiClock className="mr-2" />
                                        <span>Available Today</span>
                                    </div>
                                    <div className="flex items-center">
                                        <FiDollarSign className="mr-1" />
                                        <span>{chef.price}</span>
                                    </div>
                                </div>

                                <button className="w-full py-3 border border-white/30 rounded-xl text-white hover:bg-white/10 hover:border-rich-orange/50 transition-all duration-300">
                                    View Profile
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
