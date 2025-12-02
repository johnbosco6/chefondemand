'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { FaCheck, FaChevronRight, FaChevronLeft, FaUpload, FaUser, FaUtensils, FaTruck, FaFileContract, FaCamera } from 'react-icons/fa';

export default function ChefRegistrationForm() {
    const t = useTranslations('ChefRegistration');
    const [currentStage, setCurrentStage] = useState(1);
    const [formData, setFormData] = useState({
        // Stage 1
        fullName: '', dob: '', pesel: '', address: '', phone: '', email: '',
        idType: 'dowod', idNumber: '', taxType: 'jdg', nip: '', companyName: '', iban: '',
        // Stage 2
        yearsExp: '', education: 'no', institution: '', employment: '',
        certs: [] as string[], cuisine: [] as string[], dietary: [] as string[],
        style: '', services: [] as string[],
        // Stage 3
        radius: '', transport: '', availability: [] as string[],
        equipment: '', portable: 'no', shopping: '',
        rate: '', minHours: '', cancellation: '',
        // Stage 4
        insurance: 'no', taxConfirm: false, sanepidConfirm: false,
        hygieneConfirm: false, physicalConfirm: false,
        // Stage 5
        backgroundCheck: false, agreement: false, marketing: false, source: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        if (type === 'checkbox') {
            const checked = (e.target as HTMLInputElement).checked;
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleMultiSelect = (name: string, value: string) => {
        setFormData(prev => {
            const list = prev[name as keyof typeof prev] as string[];
            if (list.includes(value)) {
                return { ...prev, [name]: list.filter(item => item !== value) };
            } else {
                return { ...prev, [name]: [...list, value] };
            }
        });
    };

    const nextStage = () => setCurrentStage(prev => Math.min(prev + 1, 5));
    const prevStage = () => setCurrentStage(prev => Math.max(prev - 1, 1));

    const renderStageIndicator = () => (
        <div className="flex justify-between mb-8 relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -z-10 rounded-full" />
            {[1, 2, 3, 4, 5].map((stage) => (
                <div
                    key={stage}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${stage <= currentStage ? 'bg-rich-orange text-warm-charcoal' : 'bg-warm-charcoal border border-white/20 text-gray-500'
                        }`}
                >
                    {stage < currentStage ? <FaCheck /> : stage}
                </div>
            ))}
        </div>
    );

    return (
        <div className="glass-card p-8 rounded-2xl w-full max-w-4xl mx-auto">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white mb-4">{t('intro.title')}</h2>
                <p className="text-gray-300">{t('intro.welcome')}</p>
            </div>

            {renderStageIndicator()}

            <form onSubmit={(e) => e.preventDefault()}>
                {/* STAGE 1: IDENTITY */}
                {currentStage === 1 && (
                    <div className="space-y-6 animate-fade-in">
                        <h3 className="text-2xl font-bold text-rich-orange mb-2 flex items-center"><FaUser className="mr-3" /> {t('stage1.title')}</h3>
                        <p className="text-sm text-gray-400 mb-6">{t('stage1.subtitle')}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage1.fullName')}</label>
                                <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage1.dob')}</label>
                                <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage1.pesel')}</label>
                                <input type="text" name="pesel" value={formData.pesel} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage1.phone')}</label>
                                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-gray-300 text-sm">{t('stage1.address')}</label>
                            <input type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage1.idType')}</label>
                                <select name="idType" value={formData.idType} onChange={handleInputChange} className="w-full bg-warm-charcoal border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none">
                                    <option value="dowod">{t('stage1.options.dowod')}</option>
                                    <option value="passport">{t('stage1.options.passport')}</option>
                                    <option value="karta">{t('stage1.options.karta')}</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage1.idNumber')}</label>
                                <input type="text" name="idNumber" value={formData.idNumber} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                            </div>
                        </div>

                        {/* File Upload Placeholders */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {['idFront', 'idBack', 'idSelfie'].map((field) => (
                                <div key={field} className="border-2 border-dashed border-white/20 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:border-rich-orange hover:text-rich-orange transition-colors cursor-pointer">
                                    <FaUpload className="mb-2" size={24} />
                                    <span className="text-xs text-center">{t(`stage1.${field}`)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* STAGE 2: PROFILE */}
                {currentStage === 2 && (
                    <div className="space-y-6 animate-fade-in">
                        <h3 className="text-2xl font-bold text-rich-orange mb-2 flex items-center"><FaUtensils className="mr-3" /> {t('stage2.title')}</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage2.yearsExp')}</label>
                                <input type="number" name="yearsExp" value={formData.yearsExp} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage2.education')}</label>
                                <select name="education" value={formData.education} onChange={handleInputChange} className="w-full bg-warm-charcoal border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none">
                                    <option value="yes">{t('stage2.options.yes')}</option>
                                    <option value="no">{t('stage2.options.no')}</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-gray-300 text-sm">{t('stage2.style')}</label>
                            <textarea name="style" value={formData.style} onChange={handleInputChange} rows={3} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-gray-300 text-sm font-bold mb-2 block">{t('stage2.services')}</label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {['romantic', 'family', 'party', 'business', 'lessons', 'mealprep', 'events'].map((service) => (
                                    <label key={service} className="flex items-center space-x-3 cursor-pointer p-3 rounded-lg bg-white/5 hover:bg-white/10">
                                        <input
                                            type="checkbox"
                                            checked={formData.services.includes(service)}
                                            onChange={() => handleMultiSelect('services', service)}
                                            className="form-checkbox text-rich-orange rounded focus:ring-0"
                                        />
                                        <span className="text-gray-300 text-sm">{t(`stage2.options.${service}`)}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* STAGE 3: LOGISTICS */}
                {currentStage === 3 && (
                    <div className="space-y-6 animate-fade-in">
                        <h3 className="text-2xl font-bold text-rich-orange mb-2 flex items-center"><FaTruck className="mr-3" /> {t('stage3.title')}</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage3.radius')}</label>
                                <input type="number" name="radius" value={formData.radius} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm">{t('stage3.rate')}</label>
                                <input type="number" name="rate" value={formData.rate} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-gray-300 text-sm">{t('stage3.transport')}</label>
                            <select name="transport" value={formData.transport} onChange={handleInputChange} className="w-full bg-warm-charcoal border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none">
                                <option value="car">{t('stage3.options.car')}</option>
                                <option value="motorcycle">{t('stage3.options.motorcycle')}</option>
                                <option value="public">{t('stage3.options.public')}</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-gray-300 text-sm">{t('stage3.equipment')}</label>
                            <select name="equipment" value={formData.equipment} onChange={handleInputChange} className="w-full bg-warm-charcoal border border-white/10 rounded-lg p-3 text-white focus:border-rich-orange outline-none">
                                <option value="bringAll">{t('stage3.options.bringAll')}</option>
                                <option value="bringEquip">{t('stage3.options.bringEquip')}</option>
                                <option value="useClient">{t('stage3.options.useClient')}</option>
                            </select>
                        </div>
                    </div>
                )}

                {/* STAGE 4: LEGAL */}
                {currentStage === 4 && (
                    <div className="space-y-6 animate-fade-in">
                        <h3 className="text-2xl font-bold text-rich-orange mb-2 flex items-center"><FaFileContract className="mr-3" /> {t('stage4.title')}</h3>

                        <div className="space-y-4 bg-white/5 p-6 rounded-xl border border-white/10">
                            <label className="flex items-start space-x-3 cursor-pointer">
                                <input type="checkbox" name="taxConfirm" checked={formData.taxConfirm} onChange={handleInputChange} className="mt-1 form-checkbox text-rich-orange rounded focus:ring-0" />
                                <span className="text-gray-300 text-sm">{t('stage4.taxConfirm')}</span>
                            </label>
                            <label className="flex items-start space-x-3 cursor-pointer">
                                <input type="checkbox" name="sanepidConfirm" checked={formData.sanepidConfirm} onChange={handleInputChange} className="mt-1 form-checkbox text-rich-orange rounded focus:ring-0" />
                                <span className="text-gray-300 text-sm">{t('stage4.sanepidConfirm')}</span>
                            </label>
                            <label className="flex items-start space-x-3 cursor-pointer">
                                <input type="checkbox" name="hygieneConfirm" checked={formData.hygieneConfirm} onChange={handleInputChange} className="mt-1 form-checkbox text-rich-orange rounded focus:ring-0" />
                                <span className="text-gray-300 text-sm">{t('stage4.hygieneConfirm')}</span>
                            </label>
                            <label className="flex items-start space-x-3 cursor-pointer">
                                <input type="checkbox" name="physicalConfirm" checked={formData.physicalConfirm} onChange={handleInputChange} className="mt-1 form-checkbox text-rich-orange rounded focus:ring-0" />
                                <span className="text-gray-300 text-sm">{t('stage4.physicalConfirm')}</span>
                            </label>
                        </div>
                    </div>
                )}

                {/* STAGE 5: FINALIZATION */}
                {currentStage === 5 && (
                    <div className="space-y-6 animate-fade-in">
                        <h3 className="text-2xl font-bold text-rich-orange mb-2 flex items-center"><FaCamera className="mr-3" /> {t('stage5.title')}</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 hover:border-rich-orange hover:text-rich-orange transition-colors cursor-pointer h-48">
                                <FaUser className="mb-4" size={32} />
                                <span className="text-sm text-center">{t('stage5.headshot')}</span>
                            </div>
                            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 hover:border-rich-orange hover:text-rich-orange transition-colors cursor-pointer h-48">
                                <FaUtensils className="mb-4" size={32} />
                                <span className="text-sm text-center">{t('stage5.portfolio')}</span>
                            </div>
                        </div>

                        <div className="space-y-4 bg-white/5 p-6 rounded-xl border border-white/10">
                            <label className="flex items-start space-x-3 cursor-pointer">
                                <input type="checkbox" name="backgroundCheck" checked={formData.backgroundCheck} onChange={handleInputChange} className="mt-1 form-checkbox text-rich-orange rounded focus:ring-0" />
                                <span className="text-gray-300 text-sm font-bold">{t('stage5.backgroundCheck')}</span>
                            </label>
                            <label className="flex items-start space-x-3 cursor-pointer">
                                <input type="checkbox" name="agreement" checked={formData.agreement} onChange={handleInputChange} className="mt-1 form-checkbox text-rich-orange rounded focus:ring-0" />
                                <span className="text-gray-300 text-sm">{t('stage5.agreement')}</span>
                            </label>
                        </div>
                    </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-10 pt-6 border-t border-white/10">
                    {currentStage > 1 ? (
                        <button onClick={prevStage} className="flex items-center text-gray-400 hover:text-white transition-colors px-6 py-3 rounded-lg hover:bg-white/5">
                            <FaChevronLeft className="mr-2" /> Back
                        </button>
                    ) : <div></div>}

                    {currentStage < 5 ? (
                        <button onClick={nextStage} className="flex items-center bg-rich-orange text-warm-charcoal font-bold px-8 py-3 rounded-lg hover:bg-rich-orange-light transition-all shadow-lg shadow-rich-orange/20">
                            Next <FaChevronRight className="ml-2" />
                        </button>
                    ) : (
                        <button className="flex items-center bg-green-500 text-white font-bold px-8 py-3 rounded-lg hover:bg-green-400 transition-all shadow-lg shadow-green-500/20">
                            {t('stage5.submit')}
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
