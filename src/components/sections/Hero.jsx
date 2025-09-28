// src/components/sections/Hero.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Eye, Download, ChevronRight, Terminal } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/personalData.jsx';
import MyPhoto from '../../assets/me.jpg';

const CanvasBackground = React.memo(({ isDarkMode }) => {
    const canvasRef = useRef(null);

    const animateParticles = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const setCanvasDimensions = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        setCanvasDimensions();
        
        let particles = [];
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.5 + 0.2
          });
        }
        
        let animationFrameId;
        const animate = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          
          particles.forEach((particle, i) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Boundary check
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            
            // Draw particle
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = isDarkMode ? `rgba(147, 51, 234, ${particle.opacity})` : `rgba(100, 116, 139, ${particle.opacity})`;
            ctx.fill();
            
            // Draw lines
            particles.slice(i + 1).forEach(p2 => {
              const dx = particle.x - p2.x;
              const dy = particle.y - p2.y;
              const distance = Math.sqrt(dx * dx + dy * dy);
              
              if (distance < 120) {
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = isDarkMode ? `rgba(147, 51, 234, ${0.1 * (1 - distance / 120)})` : `rgba(100, 116, 139, ${0.1 * (1 - distance / 120)})`;
                ctx.stroke();
              }
            });
          });
          
          animationFrameId = requestAnimationFrame(animate);
        };
        
        animate();
        
        const handleResize = () => {
          setCanvasDimensions();
          particles = [];
           for (let i = 0; i < particleCount; i++) {
            particles.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              vx: (Math.random() - 0.5) * 0.5,
              vy: (Math.random() - 0.5) * 0.5,
              size: Math.random() * 2 + 1,
              opacity: Math.random() * 0.5 + 0.2
            });
          }
        };
        
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isDarkMode]);

    useEffect(() => {
        // Use a slight delay to ensure the canvas ref is attached
        const timeoutId = setTimeout(animateParticles, 100); 
        return () => clearTimeout(timeoutId);
    }, [animateParticles]);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-50 z-0" />;
});


const Hero = () => {
  const { isDarkMode, themeClasses } = useTheme();
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Typing animation logic
  const fullText = "Building Tomorrow's Web Today";
  useEffect(() => {
    if (typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    } else if (isTyping) {
      // Small pause before loop/stop
      const pauseTimeout = setTimeout(() => setIsTyping(false), 500);
      return () => clearTimeout(pauseTimeout);
    }
  }, [typedText, isTyping, fullText]);


  return (
    <>
      <CanvasBackground isDarkMode={isDarkMode} />
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-24 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 relative z-10">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-green-400 text-sm font-medium">Available for hire</span>
              </div>
              <div>
                <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                  <span className={`block ${themeClasses.textHeading}`}>Hi, I'm</span>
                  <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent animate-gradient-x">
                    {personalInfo.name}
                  </span>
                </h1>
                <div className={`mt-4 text-2xl lg:text-3xl font-light ${themeClasses.textSecondary}`}>
                  <Terminal className="inline-block w-8 h-8 mr-2 text-purple-400" />
                  <span className="font-mono">{typedText}</span>
                  {isTyping && <span className="animate-pulse">|</span>}
                </div>
              </div>
              <p className={`text-lg ${themeClasses.textSecondary} leading-relaxed`}>
                Passionate full-stack developer crafting 
                <span className="text-purple-400 font-semibold"> exceptional digital experiences</span> with 
                modern technologies. Specialized in building scalable web applications that make a difference.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="/projects"
                  className="group relative px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    View My Work
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
                <a
                  href={personalInfo.cvUrl}
                  download
                  className="px-8 py-3 border-2 border-purple-500/50 hover:border-purple-500 rounded-xl font-semibold text-purple-400 hover:bg-purple-500/10 transition-all duration-300 flex items-center gap-2"
                  aria-label="Download Mohamed Ghazouan's CV"
                >
                  <Download className="w-5 h-5" />
                  Download CV
                </a>
              </div>
            </div>
            {/* Personal Photo with Animated Rings */}
            <div className="relative lg:flex justify-center items-center hidden z-10">
              <div className="relative w-80 h-80">
                {/* Animated rings */}
                <div className="absolute inset-0 rounded-full border-2 border-purple-500/20 animate-spin" style={{ animationDuration: '20s' }}></div>
                <div className="absolute inset-4 rounded-full border-2 border-pink-500/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
                <div className="absolute inset-8 rounded-full border-2 border-orange-500/20 animate-spin" style={{ animationDuration: '25s' }}></div>
                
                {/* Photo container */}
                <div className={`absolute inset-12 bg-gradient-to-br ${isDarkMode ? 'from-purple-600/20 to-pink-600/20' : 'from-purple-100/30 to-pink-100/30'} rounded-full backdrop-blur-sm ${themeClasses.border} overflow-hidden`}>
                  <img 
                    src={MyPhoto} 
                    alt={personalInfo.name}
                    className="w-full h-full object-cover rounded-full hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {/* Floating badges */}
                <div className="absolute top-8 right-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium animate-bounce">
                  Full-Stack
                </div>
                <div className="absolute bottom-8 left-8 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-medium animate-bounce" style={{ animationDelay: '1s' }}>
                  Developer
                </div>
              </div>
            </div>
          </div>
        </div>
        <style jsx>{`
            @keyframes gradient-x {
              0%, 100% {
                background-size: 200% 200%;
                background-position: left center;
              }
              50% {
                background-size: 200% 200%;
                background-position: right center;
              }
            }
            .animate-gradient-x {
              animation: gradient-x 4s ease infinite;
            }
          `}</style>
      </section>
    </>
  );
};

export default Hero;