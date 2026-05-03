import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// 常量配置
const SCROLL_THRESHOLD = 100;
const ANIMATION_DURATIONS = {
  background: 2,
  text: 1.2,
  scroll: 1.5
};

// 背景图片数组 - 四张wallpaper图片随机选择
const WALLPAPERS = [
  '/wallpaper.png',
  '/wallpaper1.png',
  '/wallpaper2.png', 
  '/wallpaper3.png'
];

const Hero = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState('');

  // 视差和缩放效果
  const parallaxY = useTransform(scrollY, [0, 800], [0, 300]);
  const titleOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  // 地球缩放效果 - 随滚动放大
  const earthScale = useTransform(scrollY, [0, 800], [1, 4]);
  const earthOpacity = useTransform(scrollY, [0, 500], [0.6, 0.9]);

  useEffect(() => {
    // 随机选择背景图片
    const randomIndex = Math.floor(Math.random() * WALLPAPERS.length);
    const selectedWallpaper = WALLPAPERS[randomIndex];
    setBackgroundImage(selectedWallpaper);
    console.log('随机选择的背景图片:', selectedWallpaper);
    
    const handleScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* 背景层 */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ 
          background: 'radial-gradient(ellipse at center, #1e40af 0%, #0c1f4a 100%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: ANIMATION_DURATIONS.background }}
      />

      {/* 地球背景层 - 随滚动放大 */}
      <motion.div
        className="absolute inset-0 z-10"
        style={{ 
          scale: earthScale,
          opacity: earthOpacity,
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          filter: 'brightness(1.1) contrast(1.05) saturate(1.1)',
        }}
      />

      {/* 文字内容层 */}
      <motion.div 
        className="text-center z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ opacity: titleOpacity }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: ANIMATION_DURATIONS.text, delay: 0.5 }}
      >
        <motion.h1
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] 2xl:text-[12rem] font-black text-white mb-4 sm:mb-6 drop-shadow-2xl leading-tight tracking-tight"
          style={{
            fontFamily: '"Inter", "SF Pro Display", "Helvetica Neue", system-ui, sans-serif',
            background: 'linear-gradient(135deg, #ffffff 0%, #e0f2fe 50%, #b3e5fc 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 40px rgba(255, 255, 255, 0.5)',
          }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_DURATIONS.text, delay: 0.7 }}
        >
          <span className="block sm:inline">Green Earth</span>
        </motion.h1>
        
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-light text-white mb-6 sm:mb-8 drop-shadow-xl px-2 leading-relaxed tracking-wide"
          style={{
            fontFamily: '"Inter", "SF Pro Display", "Helvetica Neue", system-ui, sans-serif',
            background: 'linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '0.1em',
          }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_DURATIONS.text, delay: 0.9 }}
        >
          低碳生活
        </motion.h2>
        
        <motion.p
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl text-white/95 mb-8 sm:mb-12 font-normal drop-shadow-lg px-2 leading-relaxed tracking-wide"
          style={{
            fontFamily: '"Inter", "SF Pro Text", "Helvetica Neue", system-ui, sans-serif',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
            letterSpacing: '0.05em',
          }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_DURATIONS.text, delay: 1.1 }}
        >
          携手共建绿色未来
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_DURATIONS.text, delay: 1.3 }}
        >
          <motion.button
            className="glass px-6 sm:px-8 md:px-10 lg:px-12 py-3 sm:py-4 md:py-5 lg:py-6 text-white font-medium rounded-full hover:bg-white/20 transition-all duration-300 w-full sm:w-auto text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl tracking-wide"
            style={{
              fontFamily: '"Inter", "SF Pro Text", "Helvetica Neue", system-ui, sans-serif',
              letterSpacing: '0.05em',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
            }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('tips').scrollIntoView({ behavior: 'smooth' })}
          >
            开始探索 🌱
          </motion.button>
          
          <motion.button
            className="glass px-6 sm:px-8 md:px-10 lg:px-12 py-3 sm:py-4 md:py-5 lg:py-6 text-white font-medium rounded-full hover:bg-white/20 transition-all duration-300 w-full sm:w-auto text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl tracking-wide"
            style={{
              fontFamily: '"Inter", "SF Pro Text", "Helvetica Neue", system-ui, sans-serif',
              letterSpacing: '0.05em',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
            }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('game').scrollIntoView({ behavior: 'smooth' })}
          >
            开始游戏 🎮
          </motion.button>
        </motion.div>
      </motion.div>

      {/* 滚动指示器 */}
      <motion.div
        className="absolute bottom-4 sm:bottom-8 left-0 right-0 z-30"
        style={{ opacity: scrolled ? 0 : 1 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: scrolled ? 0 : 1, 
          y: [0, 10, 0]
        }}
        transition={{ 
          opacity: { duration: ANIMATION_DURATIONS.scroll, delay: 1.5 },
          y: { duration: 2, repeat: Infinity }
        }}
      >
        <div className="text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full flex justify-center items-center mx-auto mb-2">
            <motion.div
              className="w-1 h-2 sm:h-3 bg-white rounded-full"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <p 
            className="text-white text-xs sm:text-sm text-center px-2 tracking-wide"
            style={{
              fontFamily: '"Inter", "SF Pro Text", "Helvetica Neue", system-ui, sans-serif',
              letterSpacing: '0.1em',
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.3)',
            }}
          >
            滚动探索 🌍
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;