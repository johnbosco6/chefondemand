'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/contexts/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut, FiCalendar } from 'react-icons/fi';

export default function Navbar() {
    const t = useTranslations('Navigation');
    const { user, logout } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-2' : 'bg-transparent py-4'
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link href="/pl" className="relative h-12 w-32">
                    <Image
                        src="/images/logo.png"
                        alt="Chef on Demand"
                        fill
                        className="object-contain"
                        priority
                    />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link href="/pl" className="text-white hover:text-rich-orange transition-colors duration-200">
                        {t('home')}
                    </Link>
                    <Link href="/pl/chefs" className="text-white hover:text-rich-orange transition-colors duration-200">
                        {t('chefs')}
                    </Link>
                    <Link href="#how-it-works" className="text-white hover:text-rich-orange transition-colors duration-200">
                        {t('howItWorks')}
                    </Link>
                    <Link href="#contact" className="text-white hover:text-rich-orange transition-colors duration-200">
                        {t('contact')}
                    </Link>

                    {user ? (
                        <div className="relative">
                            <button
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                className="flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full hover:bg-white/20 transition-all"
                            >
                                <Image
                                    src={user.avatar || '/images/default-avatar.png'}
                                    alt={user.name}
                                    width={32}
                                    height={32}
                                    className="rounded-full"
                                />
                                <span className="text-white">{user.name.split(' ')[0]}</span>
                            </button>

                            {isUserMenuOpen && (
                                <div className="absolute right-0 mt-2 w-48 glass-card rounded-lg shadow-lg py-2">
                                    <Link
                                        href="/pl/profile"
                                        className="flex items-center space-x-2 px-4 py-2 text-white hover:bg-white/10"
                                        onClick={() => setIsUserMenuOpen(false)}
                                    >
                                        <FiUser />
                                        <span>{t('profile')}</span>
                                    </Link>
                                    <Link
                                        href="/pl/bookings"
                                        className="flex items-center space-x-2 px-4 py-2 text-white hover:bg-white/10"
                                        onClick={() => setIsUserMenuOpen(false)}
                                    >
                                        <FiCalendar />
                                        <span>{t('bookings')}</span>
                                    </Link>
                                    <button
                                        onClick={() => {
                                            logout();
                                            setIsUserMenuOpen(false);
                                        }}
                                        className="flex items-center space-x-2 px-4 py-2 text-white hover:bg-white/10 w-full text-left"
                                    >
                                        <FiLogOut />
                                        <span>{t('logout')}</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link
                            href="/pl/auth/login"
                            className="px-6 py-2 bg-rich-orange text-warm-charcoal font-bold rounded-full hover:bg-rich-orange-light transition-all duration-300"
                        >
                            {t('login')}
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white text-2xl"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 glass-dark p-4 flex flex-col space-y-4 border-b border-white/10">
                    <Link
                        href="/pl"
                        className="text-white hover:text-rich-orange py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        {t('home')}
                    </Link>
                    <Link
                        href="/pl/chefs"
                        className="text-white hover:text-rich-orange py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        {t('chefs')}
                    </Link>
                    <Link
                        href="#how-it-works"
                        className="text-white hover:text-rich-orange py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        {t('howItWorks')}
                    </Link>
                    <Link
                        href="#contact"
                        className="text-white hover:text-rich-orange py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        {t('contact')}
                    </Link>

                    {user ? (
                        <>
                            <Link
                                href="/pl/profile"
                                className="text-white hover:text-rich-orange py-2"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {t('profile')}
                            </Link>
                            <button
                                onClick={() => {
                                    logout();
                                    setIsMobileMenuOpen(false);
                                }}
                                className="text-white hover:text-rich-orange py-2 text-left"
                            >
                                {t('logout')}
                            </button>
                        </>
                    ) : (
                        <Link
                            href="/pl/auth/login"
                            className="text-white hover:text-rich-orange py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {t('login')}
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
}
