import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: '🌱', label: 'Green Earth' },
    { icon: '♻️', label: 'Recycle' },
    { icon: '🌍', label: 'Earth' },
    { icon: '💚', label: 'Love' },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #064e3b 0%, #1e293b 100%)',
        }}
      />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 left-10 w-16 h-16 bg-white/5 rounded-full"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-20 right-20 w-12 h-12 bg-white/5 rounded-full"
          animate={{
            y: [0, 15, 0],
            x: [0, -15, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 left-1/3 w-20 h-20 bg-white/5 rounded-full"
          animate={{
            y: [0, -10, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Main content */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Logo and title */}
            <motion.div
              className="mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">
                🌍 Green Earth
              </h3>
              <p className="text-gray-300 text-lg">
                携手共建绿色未来
              </p>
            </motion.div>

            {/* Social icons */}
            <div className="flex justify-center space-x-6 mb-8">
              {socialLinks.map((link, index) => (
                <motion.div
                  key={index}
                  className="glass w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
                  whileHover={{ 
                    scale: 1.2, 
                    y: -5,
                    rotate: [0, -10, 10, -10, 0]
                  }}
                  transition={{ duration: 0.3 }}
                  title={link.label}
                >
                  <span className="text-xl">{link.icon}</span>
                </motion.div>
              ))}
            </div>

            {/* Environmental message */}
            <motion.div
              className="glass p-6 rounded-2xl max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-300 leading-relaxed">
                🌱 每一个环保行动都很重要<br/>
                💚 让我们一起保护地球家园<br/>
                ♻️ 可持续发展，从现在开始
              </p>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <motion.div
            className="border-t border-white/20 pt-8"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Copyright and links */}
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <motion.p
                className="text-gray-400 text-center md:text-left"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                © {currentYear} Green Earth Web. 用心守护地球 🌍
              </motion.p>

              {/* <motion.div
                className="flex space-x-6 text-sm"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <motion.a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  隐私政策
                </motion.a>
                <motion.a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  使用条款
                </motion.a>
                <motion.a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  联系我们
                </motion.a>
              </motion.div> */}
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;