import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function Vision() {
  const mapRef = useRef(null);

  const visionPoints = [
    {
      icon: '🔋',
      title: '清洁能源',
      description: '太阳能、风能、水能等可再生能源普及，告别化石燃料',
    },
    {
      icon: '🏙️',
      title: '绿色城市',
      description: '智慧城市建设，绿色建筑、垃圾零排放、空气清新',
    },
    {
      icon: '🌱',
      title: '可持续未来',
      description: '循环经济模式，人与自然和谐共生，美丽地球',
    },
  ];

  return (
    <section
      id="vision"
      className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            🔮 未来愿景
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            畅想一个绿色、清洁、可持续发展的美好未来
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Animation Section */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="glass p-8 rounded-3xl shadow-2xl max-w-md">
              <div className="text-center">
                {/* 使用静态地球图片 */}
                <motion.div
                  className="w-300px h-300px flex items-center justify-center"
                  style={{ width: '300px', height: '300px' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    rotate: 360,
                  }}
                  transition={{ 
                    opacity: { duration: 0.5 },
                    scale: { duration: 0.5 },
                    rotate: { 
                      duration: 60, 
                      repeat: Infinity, 
                      ease: "linear" 
                    }
                  }}
                >
                  <img 
                    src="/Earth.png" 
                    alt="美丽地球"
                    className="w-full h-full object-contain drop-shadow-xl"
                    style={{
                      filter: 'brightness(1.1) contrast(1.05) saturate(1.2)',
                    }}
                  />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mt-4 mb-2">
                  美丽地球
                </h3>
                <p className="text-gray-300">
                  共同守护我们唯一的家园
                </p>
              </div>
            </div>
          </motion.div>

          {/* Vision Points */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {visionPoints.map((point, index) => (
              <motion.div
                key={index}
                className="glass p-6 rounded-2xl shadow-xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex items-start space-x-4">
                  <motion.div
                    className="text-4xl"
                    whileHover={{ 
                      scale: 1.2,
                      rotate: [0, -10, 10, -10, 0],
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {point.icon}
                  </motion.div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      {point.title}
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="glass p-8 rounded-3xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              ✨ 让我们一起行动
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              每个人的小小行动，都能汇聚成改变世界的巨大力量。
              从今天开始，让我们一起为地球的美好未来贡献自己的力量！
            </p>
            <motion.button
              className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:bg-primary/90 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('hero').scrollIntoView({ behavior: 'smooth' })}
            >
              回到顶部 🚀
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};