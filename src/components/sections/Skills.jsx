// src/components/sections/Skills.jsx
import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { skillsData } from '../../data/personalData.jsx';
import SectionTitle from '../common/SectionTitle';

const categoryColors = {
    'Advanced': 'text-green-400 border-green-400',
    'Intermediate': 'text-yellow-400 border-yellow-400',
    'Familiar': 'text-cyan-400 border-cyan-400',
};

const Skills = () => {
    const { isDarkMode, themeClasses } = useTheme();

    return (
        <section id="skills" className={`py-20 ${isDarkMode ? 'bg-gradient-to-b from-transparent via-purple-950/20 to-transparent' : 'bg-gray-100'} relative`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle 
                    title="Technical Arsenal" 
                    subtitle="Tools and technologies I use to build amazing experiences" 
                    gradient="from-cyan-400 to-blue-400"
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillsData.map((skill, idx) => (
                        <div key={idx} className={`group relative ${themeClasses.cardBg} rounded-xl p-6 ${themeClasses.border} shadow-lg ${themeClasses.hover} transition-all duration-300 hover:scale-[1.05] overflow-hidden`}>
                            <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                            <div className="relative z-10">
                                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${skill.color} text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl`}>{skill.icon}</div>
                                <h3 className={`text-xl font-bold ${themeClasses.textHeading} mb-2`}>{skill.name}</h3>
                                
                                <span className={`inline-block mb-4 px-3 py-1 text-xs font-semibold rounded-full border ${categoryColors[skill.category]}`}>
                                    {skill.category}
                                </span>
                                
                                <h4 className={`text-sm font-bold ${themeClasses.textHeading} mb-3 border-t pt-3 ${themeClasses.border}`}>Key Technologies</h4>
                                <div className="flex flex-wrap gap-2">
                                    {skill.techs.map((tech, techIdx) => (
                                        <span key={techIdx} className={`px-3 py-1 text-xs font-medium ${isDarkMode ? 'bg-gray-800 text-purple-300' : 'bg-purple-100 text-purple-700'} rounded-full`}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                <p className={`text-center mt-12 text-sm ${themeClasses.textSecondary}`}>
                    *Note: This selection reflects my primary technologies. I am always learning new tools!
                </p>
            </div>
        </section>
    );
};

export default Skills;