import React from 'react';
import { motion } from 'framer-motion';
import { HeartIcon, CodeBracketIcon } from '@heroicons/react/24/solid';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative bg-black/20 backdrop-blur-2xl border-t border-white/10"
      style={{
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      }}
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-transparent to-pink-900/10 pointer-events-none"></div>
      
      <div className="relative container mx-auto px-6 py-12">
        <div className="text-center space-y-6">
          {/* Logo and Brand */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center space-x-3 mb-6"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
              🎮
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              GameZone
            </span>
          </motion.div>

          {/* Main Footer Text */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10 inline-block"
          >
            <div className="flex items-center justify-center text-white/70 hover:text-white/90 transition-colors duration-300">
              <span className="mr-2">© 2025 Jardson Silva. Feito com</span>
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                <HeartIcon className="w-5 h-5 text-red-400" />
              </motion.div>
              <span className="ml-2">para gamers!</span>
            </div>
          </motion.div>
          
          {/* Beta Notice */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl p-4 border border-purple-400/20 inline-block"
          >
            <p className="text-sm text-purple-200 font-medium">
              🚀 Site em versão beta - Sua aventura está apenas começando!
            </p>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            className="flex items-center justify-center space-x-6 text-xs text-white/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center space-x-2 bg-white/[0.02] backdrop-blur-sm rounded-lg px-3 py-2 border border-white/5">
              <CodeBracketIcon className="w-4 h-4" />
              <span>React</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/[0.02] backdrop-blur-sm rounded-lg px-3 py-2 border border-white/5">
              <span>⚡</span>
              <span>FastAPI</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/[0.02] backdrop-blur-sm rounded-lg px-3 py-2 border border-white/5">
              <span>☕</span>
              <span>Muito amor</span>
            </div>
          </motion.div>

          {/* Social Links Placeholder */}
          <motion.div
            className="pt-6 border-t border-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p className="text-xs text-white/40">
              Conecte-se conosco nas redes sociais para updates e novidades!
            </p>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
    </motion.footer>
  );
};

export default Footer;