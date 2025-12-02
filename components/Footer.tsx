'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Footer() {
    const t = useTranslations('Footer');

    return (
        <footer className="relative bg-warm-charcoal-light/50 border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-4">
                {/* Top Section: Brand & Newsletter */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 border-b border-white/5 pb-12">
                    <div className="lg:col-span-4">
                        <Link href="/" className="relative block h-12 w-32 mb-6">
                            <Image
                                src="/images/logo.png"
                                alt="Chef on Demand"
                                fill
                                className="object-contain"
                            />
                        </Link>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            {t('aboutDesc')}
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-rich-orange hover:text-warm-charcoal transition-all duration-300">
                                <FaFacebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-rich-orange hover:text-warm-charcoal transition-all duration-300">
                                <FaInstagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-rich-orange hover:text-warm-charcoal transition-all duration-300">
                                <FaTwitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-rich-orange hover:text-warm-charcoal transition-all duration-300">
                                <FaLinkedin size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-2"></div>

                    <div className="lg:col-span-6 bg-white/5 rounded-2xl p-8 border border-white/10">
                        <h4 className="text-white font-bold text-xl mb-2">{t('newsletterTitle')}</h4>
                        <p className="text-gray-400 mb-6">{t('newsletterDesc')}</p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="flex-1 bg-warm-charcoal border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rich-orange transition-colors"
                            />
                            <button className="bg-rich-orange text-warm-charcoal font-bold px-6 py-3 rounded-lg hover:bg-rich-orange-light transition-colors whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Middle Section: Links */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
                    {/* Column 1: About */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg">{t('about')}</h4>
                        <ul className="space-y-3">
                            <li><Link href="/story" className="text-gray-400 hover:text-rich-orange transition-colors">{t('links.story')}</Link></li>
                            <li><Link href="/careers" className="text-gray-400 hover:text-rich-orange transition-colors">{t('links.careers')}</Link></li>
                            <li><Link href="/press" className="text-gray-400 hover:text-rich-orange transition-colors">{t('links.press')}</Link></li>
                            <li><Link href="/blog" className="text-gray-400 hover:text-rich-orange transition-colors">{t('links.blog')}</Link></li>
                        </ul>
                    </div>

                    {/* Column 2: For Chefs */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg">{t('forChefs')}</h4>
                        <ul className="space-y-3">
                            <li><Link href="/chefs/join" className="text-gray-400 hover:text-rich-orange transition-colors">{t('links.join')}</Link></li>
                            <li><Link href="/chefs/resources" className="text-gray-400 hover:text-rich-orange transition-colors">{t('links.resources')}</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Locations */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg">{t('locations')}</h4>
                        <ul className="space-y-3">
                            <li><Link href="/locations/warszawa" className="text-gray-400 hover:text-rich-orange transition-colors">Warszawa</Link></li>
                            <li><Link href="/locations/krakow" className="text-gray-400 hover:text-rich-orange transition-colors">Kraków</Link></li>
                            <li><Link href="/locations/wroclaw" className="text-gray-400 hover:text-rich-orange transition-colors">Wrocław</Link></li>
                            <li><Link href="/locations/gdansk" className="text-gray-400 hover:text-rich-orange transition-colors">Gdańsk</Link></li>
                            <li><Link href="/locations/poznan" className="text-gray-400 hover:text-rich-orange transition-colors">Poznań</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Cuisines */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg">{t('cuisines')}</h4>
                        <ul className="space-y-3">
                            <li><Link href="/pl/cuisines/italian" className="text-gray-400 hover:text-rich-orange transition-colors">Włoska</Link></li>
                            <li><Link href="/pl/cuisines/asian" className="text-gray-400 hover:text-rich-orange transition-colors">Azjatycka</Link></li>
                            <li><Link href="/pl/cuisines/polish" className="text-gray-400 hover:text-rich-orange transition-colors">Polska</Link></li>
                            <li><Link href="/pl/cuisines/french" className="text-gray-400 hover:text-rich-orange transition-colors">Francuska</Link></li>
                            <li><Link href="/pl/cuisines/vegetarian" className="text-gray-400 hover:text-rich-orange transition-colors">Wegetariańska</Link></li>
                        </ul>
                    </div>

                    {/* Column 5: Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg">{t('contact')}</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start text-gray-400">
                                <FaMapMarkerAlt className="mt-1 mr-3 text-rich-orange shrink-0" />
                                <span>ul. Marszałkowska 123<br />00-001 Warszawa</span>
                            </li>
                            <li className="flex items-center text-gray-400">
                                <FaPhone className="mr-3 text-rich-orange shrink-0" />
                                <span>+48 123 456 789</span>
                            </li>
                            <li className="flex items-center text-gray-400">
                                <FaEnvelope className="mr-3 text-rich-orange shrink-0" />
                                <span>kontakt@chefondemand.pl</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} Chef on Demand. {t('rights')}</p>
                    <div className="flex space-x-6">
                        <Link href="#" className="hover:text-white transition-colors">{t('links.privacy')}</Link>
                        <Link href="#" className="hover:text-white transition-colors">{t('links.terms')}</Link>
                        <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
