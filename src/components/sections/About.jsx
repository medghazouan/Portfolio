// src/components/sections/About.jsx
import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { timelineData, personalInfo } from '../../data/personalData.jsx';
import SectionTitle from '../common/SectionTitle';
import { MapPin, Calendar, Award } from 'lucide-react';

const About = () => {
    const { isDarkMode, themeClasses } = useTheme();

    return (
        <section id="about" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle 
                    title="My Journey" 
                    subtitle="From learning to building real-world solutions" 
                    gradient="from-purple-400 to-pink-400"
                />

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* --- Personal Bio/Details --- */}
                    <div className="space-y-6 lg:sticky lg:top-24">
                        <div className={`${isDarkMode ? 'bg-gradient-to-br from-purple-600/10 to-pink-600/10' : 'bg-purple-50'} rounded-2xl p-8 ${themeClasses.border} shadow-xl`}>
                            <h3 className={`text-2xl font-bold mb-4 ${themeClasses.textHeading}`}>Who I Am</h3>
                            <p className={`${themeClasses.textSecondary} leading-relaxed mb-4`}>
                                {personalInfo.aboutMe}
                            </p>
                            <p className={`${themeClasses.textSecondary} leading-relaxed italic border-l-4 border-purple-500 pl-4`}>
                                **My Goal:** {personalInfo.careerGoal}
                            </p>
                        </div>
                        
                        <div className={`grid grid-cols-2 gap-4 ${themeClasses.cardBg} rounded-2xl p-6 ${themeClasses.border}`}>
                            <div className="flex items-center gap-3">
                                <MapPin className="w-6 h-6 text-purple-400" />
                                <div>
                                    <p className={`text-sm font-medium ${themeClasses.textSecondary}`}>Location</p>
                                    <p className={`font-semibold ${themeClasses.textHeading}`}>{personalInfo.location}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Calendar className="w-6 h-6 text-pink-400" />
                                <div>
                                    <p className={`text-sm font-medium ${themeClasses.textSecondary}`}>Experience</p>
                                    <p className={`font-semibold ${themeClasses.textHeading}`}>2+ Years</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- Timeline --- */}
                    <div className="space-y-12">
                        {timelineData.map((item, idx) => (
                            <div key={idx} className="relative pl-8 group">
                                {/* Vertical Line */}
                                <div className={`absolute left-0 top-0 w-0.5 h-full bg-gradient-to-b ${item.color} opacity-20 group-hover:opacity-100 transition-opacity duration-300`}></div>
                                {/* Icon Circle */}
                                <div className={`absolute -left-1.5 top-0 w-8 h-8 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center text-white shadow-lg`}>{item.icon}</div>
                                
                                <div className={`${themeClasses.cardBg} rounded-xl p-6 ${themeClasses.border} ${themeClasses.hover} transition-all duration-300 transform group-hover:scale-[1.02]`}>
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className={`text-xl font-bold ${themeClasses.textHeading}`}>{item.title}</h3>
                                        <span className="text-sm text-purple-400 font-semibold px-3 py-1 bg-purple-500/10 rounded-full">{item.year}</span>
                                    </div>
                                    <p className="text-pink-400 font-medium mb-2">{item.company}</p>
                                    <p className={`${themeClasses.textSecondary} text-sm`}>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;