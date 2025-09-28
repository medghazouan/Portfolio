// src/components/sections/Projects.jsx
import React from 'react';
import { Github, ExternalLink, Zap, Rocket } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { projectsData } from '../../data/personalData.jsx';
import SectionTitle from '../common/SectionTitle';

const Projects = () => {
    const { isDarkMode, themeClasses } = useTheme();

    return (
        <section id="projects" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle 
                    title="Featured Projects" 
                    subtitle="A collection of innovative solutions showcasing modern web technologies." 
                    gradient="from-orange-400 to-red-400"
                />
                <div className="grid lg:grid-cols-2 gap-10">
                    {projectsData.map((project, index) => (
                        <article key={index} className={`group ${themeClasses.cardBg} rounded-2xl shadow-xl ${themeClasses.border} overflow-hidden hover:scale-[1.02] transition-all duration-500`}>
                            {/* Placeholder/Image */}
                            <div className={`h-48 w-full ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'} flex items-center justify-center text-center text-gray-500 overflow-hidden`}>
                                {/* Replace this with a proper <img /> tag when you have a screenshot */}
                                <div className="p-4">
                                    <Rocket className="w-8 h-8 mx-auto text-purple-500 mb-2" />
                                    <p className="text-sm">Image Placeholder: Add a screenshot here!</p>
                                </div>
                            </div>
                            
                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full">
                                        {project.type}
                                    </span>
                                    <span className={`text-sm ${themeClasses.textSecondary}`}>{project.year}</span>
                                </div>
                                <h3 className={`text-2xl font-bold mb-3 ${themeClasses.textHeading} group-hover:text-purple-500 transition-colors duration-300`}>
                                    {project.title}
                                </h3>
                                <p className={`${themeClasses.textSecondary} mb-4 leading-relaxed`}>
                                    {project.description}
                                </p>
                                
                                {/* Key Features */}
                                <div className="mb-6">
                                    <h4 className={`text-sm font-bold ${themeClasses.textHeading} mb-3 flex items-center gap-2 border-t pt-3 ${themeClasses.border}`}>
                                        <Zap className="w-4 h-4 text-orange-500" />
                                        KEY FEATURES
                                    </h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        {project.features.map((feature, featureIndex) => (
                                            <div key={featureIndex} className={`flex items-start gap-2 text-sm ${themeClasses.textSecondary}`}>
                                                <span className="w-2 h-2 mt-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex-shrink-0"></span>
                                                {feature}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                
                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, techIndex) => (
                                        <span key={techIndex} className={`px-3 py-1.5 rounded-full ${isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-200 text-gray-700'} text-xs font-medium`}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                
                                {/* Action Buttons */}
                                <div className="flex gap-3">
                                    {project.liveLink ? (
                                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-sm font-semibold transition-all duration-300 transform hover:scale-[1.03] shadow-lg hover:shadow-xl">
                                            <ExternalLink className="w-4 h-4" />
                                            Live Demo
                                        </a>
                                    ) : (
                                        <div className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl ${isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-200 text-gray-500'} text-sm font-semibold cursor-default opacity-70`}>
                                            <Rocket className="w-4 h-4" />
                                            Live Link Unavailable
                                        </div>
                                    )}
                                    {project.githubLink ? (
                                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository" className={`flex items-center justify-center p-3 rounded-xl border-2 ${isDarkMode ? 'border-gray-700 hover:border-purple-400 hover:bg-purple-900/50' : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50'} transition-all duration-300 transform hover:scale-[1.03]`}>
                                            <Github className={`w-5 h-5 ${isDarkMode ? 'text-gray-400 group-hover:text-purple-400' : 'text-gray-600 group-hover:text-purple-600'}`} />
                                        </a>
                                    ) : (
                                        <div className={`flex items-center justify-center p-3 rounded-xl border-2 ${isDarkMode ? 'border-gray-800 text-gray-600' : 'border-gray-200 text-gray-400'} cursor-default opacity-70`}>
                                            <Github className="w-5 h-5" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;