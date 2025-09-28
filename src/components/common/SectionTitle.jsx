// src/components/common/SectionTitle.jsx
import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const SectionTitle = ({ title, subtitle, gradient }) => {
    const { themeClasses } = useTheme();
    
    return (
        <div className="text-center mb-16">
            <h2 className={`text-4xl lg:text-5xl font-black mb-4 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                {title}
            </h2>
            <p className={`text-lg ${themeClasses.textSecondary} max-w-2xl mx-auto`}>
                {subtitle}
            </p>
        </div>
    );
};

export default SectionTitle;