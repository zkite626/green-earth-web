import React from 'react';
import { motion } from 'framer-motion';

const Tips = () => {
  const tips = [
    {
      id: 1,
      icon: '🚲',
      title: '绿色出行',
      description: '尽量步行、骑行或使用公共交通工具'
    },
    {
      id: 2,
      icon: '♻️',
      title: '垃圾分类',
      description: '正确分类回收，减少环境污染'
    },
    {
      id: 3,
      icon: '💡',
      title: '节约用电',
      description: '合理使用家电，降低能源消耗'
    },
    {
      id: 4,
      icon: '🌱',
      title: '种植绿植',
      description: '在家中种植绿色植物，净化空气'
    },
    {
      id: 5,
      icon: '💧',
      title: '节约用水',
      description: '合理使用水资源，珍惜每一滴水'
    },
    {
      id: 6,
      icon: '🍃',
      title: '减少浪费',
      description: '理性消费，避免不必要的浪费'
    }
  ];

  return (
    <section
      id="tips"
      className="py-20 px-4 relative bg-gradient-to-br from-green-50 to-blue-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            🌿 低碳生活小贴士
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            每一个小小的改变，都能为地球的未来带来积极的影响
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {tips.map((tip, index) => (
            <motion.div
              key={tip.id}
              className="glass p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <div className="text-center">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {tip.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {tip.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {tip.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-700 text-center">
实践这些小贴士，让我们一起守护地球！
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Tips;
