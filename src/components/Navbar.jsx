import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    setIsMobileMenuOpen(false) // 点击导航后关闭移动菜单
    
    // 添加延迟确保移动菜单关闭动画完成
    setTimeout(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        const navbarHeight = 80 // 导航栏高度
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
      }
    }, 100) // 短暂延迟确保移动菜单关闭
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const navItems = [
    { id: 'hero', label: '首页' },
    { id: 'vision', label: '愿景' },
    { id: 'tips', label: '小贴士' },
    { id: 'game', label: '游戏' }
  ]

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled ? 'py-2' : 'py-6'
      }`}
    >
      <div className="container mx-auto px-4">
        {/* 桌面端导航 */}
        <nav className={`nav-glass nav-container hidden md:flex items-center justify-center px-6 py-4 ${
          isScrolled ? 'scale-95' : 'scale-100'
        } transition-all duration-500 max-w-md mx-auto`}>
          <div className="flex items-center w-full">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`nav-item flex-1 py-2 rounded-full text-white font-medium text-sm text-center transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'active bg-white/30 shadow-lg' 
                    : 'hover:bg-white/20'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </nav>

        {/* 移动端导航 */}
        <div className="md:hidden">
          <div className={`nav-glass flex items-center justify-between px-6 py-3 ${
            isScrolled ? 'scale-95' : 'scale-100'
          } transition-all duration-500`}>
            {/* 品牌标识 */}
            <motion.div
              className="text-white font-bold text-lg"
              whileHover={{ scale: 1.05 }}
            >
              绿色地球
            </motion.div>

            {/* 汉堡菜单按钮 */}
            <motion.button
              onClick={toggleMobileMenu}
              className="text-white p-2 rounded-full hover:bg-white/20 transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </motion.button>
          </div>

          {/* 移动端菜单 */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="nav-glass mt-2 overflow-hidden"
              >
                <div className="flex flex-col space-y-2 p-4">
                  {navItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`nav-item px-4 py-3 rounded-full text-white font-medium text-sm text-left transition-all duration-300 ${
                        activeSection === item.id 
                          ? 'active bg-white/30 shadow-lg' 
                          : 'hover:bg-white/20'
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  )
}