import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 垃圾分类数据常量
const WASTE_ITEMS = {
  recyclable: [
    { id: 1, name: '塑料瓶', icon: '🍶' },
    { id: 2, name: '纸张', icon: '📄' },
    { id: 3, name: '玻璃瓶', icon: '🍾' },
    { id: 4, name: '易拉罐', icon: '🥤' },
    { id: 5, name: '报纸', icon: '📰' },
    { id: 6, name: '纸盒', icon: '📦' }
  ],
  organic: [
    { id: 7, name: '苹果核', icon: '🍎' },
    { id: 8, name: '香蕉皮', icon: '🍌' },
    { id: 9, name: '菜叶', icon: '🥬' },
    { id: 10, name: '剩饭', icon: '🍚' },
    { id: 11, name: '骨头', icon: '🦴' },
    { id: 12, name: '蛋壳', icon: '🥚' }
  ],
  hazardous: [
    { id: 13, name: '电池', icon: '🔋' },
    { id: 14, name: '灯泡', icon: '💡' },
    { id: 15, name: '温度计', icon: '🌡️' },
    { id: 16, name: '农药瓶', icon: '🧴' },
    { id: 17, name: '油漆桶', icon: '🪣' }
  ],
  other: [
    { id: 18, name: '尿布', icon: '🍼' },
    { id: 19, name: '烟头', icon: '🚬' },
    { id: 20, name: '陶瓷', icon: '🏺' },
    { id: 21, name: '灰尘', icon: '🪶' }
  ]
};

// 所有垃圾物品数组
const ALL_WASTE_ITEMS = Object.values(WASTE_ITEMS).flat().map(item => ({
  ...item,
  type: Object.keys(WASTE_ITEMS).find(key => 
    WASTE_ITEMS[key].some(wasteItem => wasteItem.id === item.id)
  )
}));

// 垃圾桶配置
const BINS = [
  { type: 'recyclable', name: '可回收垃圾', color: 'bg-blue-500', icon: '♻️' },
  { type: 'organic', name: '厨余垃圾', color: 'bg-green-500', icon: '🍃' },
  { type: 'hazardous', name: '有害垃圾', color: 'bg-red-500', icon: '⚠️' },
  { type: 'other', name: '其他垃圾', color: 'bg-gray-500', icon: '🗑️' }
];

const Game = () => {
  const [trees, setTrees] = useState([]);
  const [gameMode, setGameMode] = useState('planting');
  const [score, setScore] = useState(0);
  const [draggedItem, setDraggedItem] = useState(null);

  // Tree planting game
  const plantTree = () => {
    const newTree = {
      id: Date.now(),
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
    };
    setTrees([...trees, newTree]);
    setScore(score + 10);
  };

  // 垃圾分类游戏状态
  const [currentWasteItems, setCurrentWasteItems] = useState([]);
  const [usedItemIds, setUsedItemIds] = useState([]);
  const [feedback, setFeedback] = useState({ show: false, type: '', message: '', item: null });

  // 获取随机垃圾物品
  const getRandomWasteItems = () => {
    const availableItems = ALL_WASTE_ITEMS.filter(item => !usedItemIds.includes(item.id));
    
    if (availableItems.length < 4) {
      // 如果可用物品不足，重置已使用列表
      setUsedItemIds([]);
      return ALL_WASTE_ITEMS.slice(0, 4);
    }
    
    const shuffled = [...availableItems].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 4);
  };

  // 初始化垃圾物品
  React.useEffect(() => {
    if (gameMode === 'sorting' && currentWasteItems.length === 0) {
      setCurrentWasteItems(getRandomWasteItems());
    }
  }, [gameMode]);

  // 拖拽和触摸事件处理
  const handleDragStart = (item) => setDraggedItem(item);
  const handleTouchStart = (item) => setDraggedItem(item);
  const handleTouchEnd = () => setDraggedItem(null);

  // 移动端点击分类功能
  const handleItemClick = (item) => {
    if (window.innerWidth <= 768) {
      setDraggedItem(item);
    }
  };

  // 获取单个新的垃圾物品
  const getNewWasteItem = () => {
    const availableItems = ALL_WASTE_ITEMS.filter(item => 
      !usedItemIds.includes(item.id) && 
      !currentWasteItems.some(currentItem => currentItem.id === item.id)
    );
    
    if (availableItems.length === 0) {
      // 如果没有可用物品，重置已使用列表
      setUsedItemIds([]);
      const resetAvailableItems = ALL_WASTE_ITEMS.filter(item => 
        !currentWasteItems.some(currentItem => currentItem.id === item.id)
      );
      if (resetAvailableItems.length > 0) {
        return resetAvailableItems[Math.floor(Math.random() * resetAvailableItems.length)];
      }
    }
    
    return availableItems.length > 0 ? 
      availableItems[Math.floor(Math.random() * availableItems.length)] : null;
  };

  const handleDrop = (binType) => {
    if (!draggedItem) return;

    const isCorrect = draggedItem.type === binType;
    
    // 显示反馈
    setFeedback({
      show: true,
      type: isCorrect ? 'correct' : 'incorrect',
      message: isCorrect ? '分类正确！+20分 🎉' : '分类错误！-5分 😞',
      item: draggedItem
    });

    if (isCorrect) {
      setScore(score + 20);
      
      // 移除已分类的垃圾并添加到已使用列表
      const newItems = currentWasteItems.filter(item => item.id !== draggedItem.id);
      setUsedItemIds(prev => [...prev, draggedItem.id]);
      
      // 先更新当前物品列表（触发退出动画）
      setCurrentWasteItems(newItems);
      
      // 延迟添加新物品，让退出动画有时间完成
      setTimeout(() => {
        const newWasteItem = getNewWasteItem();
        if (newWasteItem) {
          setCurrentWasteItems(prev => [...prev, newWasteItem]);
        }
      }, 600); // 增加延迟时间，让动画更清晰
    } else {
      setScore(Math.max(0, score - 5));
    }
    
    setDraggedItem(null);
    
    // 3秒后隐藏反馈
    setTimeout(() => {
      setFeedback({ show: false, type: '', message: '', item: null });
    }, 3000);
  };

  return (
    <section
      id="game"
      className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-yellow-50 to-green-50"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 drop-shadow-lg">
            🎮 环保互动游戏
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            通过游戏学习环保知识，寓教于乐
          </p>
          
          {/* Game mode selector */}
          <div className="flex justify-center gap-4 mb-8">
            <motion.button
              onClick={() => setGameMode('planting')}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                gameMode === 'planting'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'glass text-gray-700 hover:bg-green-100'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🌱 种树游戏
            </motion.button>
            <motion.button
              onClick={() => setGameMode('sorting')}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                gameMode === 'sorting'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'glass text-gray-700 hover:bg-green-100'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ♻️ 垃圾分类
            </motion.button>
            <motion.button
              onClick={() => {
                setScore(0);
                setTrees([]);
                setCurrentWasteItems(getRandomWasteItems());
                setUsedItemIds([]);
                setFeedback({ show: false, type: '', message: '', item: null });
                setDraggedItem(null);
              }}
              className="glass px-6 py-3 rounded-full font-semibold text-gray-700 hover:bg-red-100 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔄 重置游戏
            </motion.button>
          </div>

          {/* Score display */}
          <motion.div
            className="glass inline-block px-6 py-3 rounded-full"
            animate={{ scale: score > 0 ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-2xl font-bold text-green-600">得分: {score}</span>
          </motion.div>
        </motion.div>

        <motion.div 
          className="glass p-8 rounded-3xl shadow-xl"
        >
          <AnimatePresence mode="wait">
            {gameMode === 'planting' ? (
              <motion.div
                key="planting"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">🌱 点击种植小树</h3>
                  <p className="text-gray-600 mb-6">每种一棵树获得10分！</p>
                  
                  <motion.button
                    onClick={plantTree}
                    className="bg-green-500 text-white px-8 py-4 rounded-full text-xl font-semibold shadow-lg hover:bg-green-600 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    animate={{ 
                      boxShadow: ["0 4px 20px rgba(34, 197, 94, 0.3)", "0 8px 30px rgba(34, 197, 94, 0.5)", "0 4px 20px rgba(34, 197, 94, 0.3)"]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    种植小树 🌱
                  </motion.button>
                </div>

                {/* Tree planting area */}
                <div className="relative h-64 bg-gradient-to-b from-blue-200 to-green-300 rounded-2xl overflow-hidden">
                  <AnimatePresence>
                    {trees.map((tree) => (
                      <motion.div
                        key={tree.id}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ 
                          scale: [0.5, 1.5, 1],
                          opacity: 1,
                        }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ 
                          duration: 0.8,
                          ease: "easeOut",
                        }}
                        className="absolute text-4xl"
                        style={{
                          left: `${tree.x}%`,
                          top: `${tree.y}%`,
                        }}
                      >
                        🌳
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {trees.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-gray-500 text-lg">点击按钮开始种树吧！</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="sorting"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">♻️ 垃圾分类挑战</h3>
                  <p className="text-gray-600 mb-6">将垃圾拖拽到正确的垃圾桶中！分类正确后会出现新的垃圾</p>
                </div>

                {/* Waste items */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <AnimatePresence mode="popLayout">
                    {currentWasteItems.map((item, index) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ 
                          opacity: 0, 
                          scale: 0.1, 
                          rotateY: -180,
                          rotateZ: -90
                        }}
                        animate={{ 
                          opacity: 1, 
                          scale: 1, 
                          rotateY: 0,
                          rotateZ: 0,
                          transition: {
                            type: "tween",
                            ease: "easeOut",
                            delay: index * 0.15,
                            duration: 0.8
                          }
                        }}
                        exit={{ 
                          opacity: 0, 
                          scale: 0.1, 
                          rotateY: 180,
                          rotateZ: 90,
                          transition: {
                            type: "tween",
                            ease: "easeIn",
                            duration: 0.6
                          }
                        }}
                        whileHover={{ 
                          scale: 1.08, 
                          y: -8, 
                          rotateZ: 3,
                          transition: { type: "tween", ease: "easeOut", duration: 0.2 }
                        }}
                        whileDrag={{ 
                          scale: 1.15, 
                          rotate: 8, 
                          zIndex: 10,
                          boxShadow: "0 15px 35px rgba(0,0,0,0.2)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        draggable
                        onDragStart={() => handleDragStart(item)}
                        onTouchStart={() => handleTouchStart(item)}
                        onTouchEnd={handleTouchEnd}
                        onClick={() => handleItemClick(item)}
                        className={`glass p-4 rounded-xl cursor-grab active:cursor-grabbing text-center hover:shadow-lg transition-all duration-300 relative ${
                          draggedItem?.id === item.id ? 'ring-2 ring-blue-400 bg-blue-50' : ''
                        }`}
                        style={{
                          transformStyle: 'preserve-3d'
                        }}
                      >
                        <div className="text-3xl mb-2">{item.icon}</div>
                        <p className="text-sm font-medium text-gray-700">{item.name}</p>
                        {draggedItem?.id === item.id && (
                          <p className="text-xs text-blue-600 mt-1">已选中 - 点击垃圾桶分类</p>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Trash bins */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {BINS.map((bin) => (
                    <motion.div
                      key={bin.type}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDrop(bin.type)}
                      onClick={() => draggedItem && handleDrop(bin.type)}
                      className={`${bin.color} p-6 rounded-2xl text-white text-center min-h-[120px] flex flex-col justify-center shadow-lg cursor-pointer`}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      animate={{
                        scale: draggedItem?.type === bin.type ? [1, 1.05, 1] : 1,
                        boxShadow: draggedItem?.type === bin.type ? 
                          ["0 10px 25px rgba(0,0,0,0.3)", "0 15px 35px rgba(0,0,0,0.5)", "0 10px 25px rgba(0,0,0,0.3)"] : 
                          "0 10px 25px rgba(0,0,0,0.3)"
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-4xl mb-2">{bin.icon}</div>
                      <p className="font-semibold text-sm">{bin.name}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Feedback Display */}
                <AnimatePresence>
                  {feedback.show && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5, y: 20 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1, 
                        y: 0,
                        transition: {
                          type: "spring",
                          stiffness: 300,
                          damping: 25
                        }
                      }}
                      exit={{ 
                        opacity: 0, 
                        scale: 0.5, 
                        y: -20,
                        transition: { duration: 0.3 }
                      }}
                      className={`mt-6 mx-auto max-w-md p-4 rounded-2xl text-center font-bold text-lg shadow-lg ${
                        feedback.type === 'correct' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-red-500 text-white'
                      }`}
                    >
                      {feedback.item && (
                        <div className="flex items-center justify-center gap-3 mb-2">
                          <span className="text-2xl">{feedback.item.icon}</span>
                          <span className="text-sm">{feedback.item.name}</span>
                        </div>
                      )}
                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: 1,
                        }}
                      >
                        {feedback.message}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Game tips */}
                <div className="mt-8 text-center">
                  <div className="glass p-4 rounded-xl inline-block">
                    <p className="text-sm text-gray-600">
                      💡 小贴士：分类正确 +20分，分类错误 -5分
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Game;