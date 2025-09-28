// src/components/layout/Footer.jsx
import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/personalData.jsx';

const Footer = () => {
    const { themeClasses } = useTheme();

    const handleEmailClick = (e) => {
        e.preventDefault();
        
        const mailtoURL = `mailto:${personalInfo.email}?subject=${encodeURIComponent('Contact from Portfolio')}`;
        
        try {
            // Try multiple methods to open email client
            window.location.href = mailtoURL;
            
            // Alternative method
            setTimeout(() => {
                const link = document.createElement('a');
                link.href = mailtoURL;
                link.target = '_blank';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }, 100);
        } catch (error) {
            // Fallback: copy email to clipboard
            if (navigator.clipboard) {
                navigator.clipboard.writeText(personalInfo.email).then(() => {
                    alert(`Email copied to clipboard: ${personalInfo.email}`);
                });
            } else {
                prompt("Copy this email address:", personalInfo.email);
            }
        }
    };

    return (
        <footer className={`relative z-10 py-8 border-t ${themeClasses.border}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className={`text-sm ${themeClasses.textSecondary} text-center sm:text-left`}>
                        &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <a 
                            href={personalInfo.github} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            aria-label="GitHub Profile" 
                            className={`w-10 h-10 rounded-lg ${themeClasses.cardBg} ${themeClasses.border} flex items-center justify-center ${themeClasses.textSecondary} hover:text-purple-400 hover:border-purple-500/50 transition-all duration-300`}
                        >
                            <Github />
                        </a>
                        <a 
                            href={personalInfo.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            aria-label="LinkedIn Profile" 
                            className={`w-10 h-10 rounded-lg ${themeClasses.cardBg} ${themeClasses.border} flex items-center justify-center ${themeClasses.textSecondary} hover:text-purple-400 hover:border-purple-500/50 transition-all duration-300`}
                        >
                            <Linkedin />
                        </a>
                        <button 
                            onClick={handleEmailClick}
                            aria-label="Email Me" 
                            className={`w-10 h-10 rounded-lg ${themeClasses.cardBg} ${themeClasses.border} flex items-center justify-center ${themeClasses.textSecondary} hover:text-purple-400 hover:border-purple-500/50 transition-all duration-300`}
                        >
                            <Mail />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;