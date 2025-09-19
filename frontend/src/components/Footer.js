import React from 'react';
import { motion } from 'framer-motion';
import { HeartIcon } from '@heroicons/react/24/solid';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="relative bg-gray-900/90 backdrop-blur-md border-t border-purple-500/20 py-8"
      style={{ boxShadow: '0 -2px 10px rgba(122, 0, 204, 0.6)' }}
    >
      <div className="container mx-auto px-4 text-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center text-gray-400 hover:text-purple-400 transition-colors duration-300"
        >
          <span className="mr-2">© 2025 Jardson Silva. Feito com</span>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <HeartIcon className="w-5 h-5 text-red-500" />
          </motion.div>
          <span className="ml-2">para gamers!</span>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm text-gray-500 mt-2"
        >
          Site em versão beta - Sua aventura está apenas começando! 🚀
        </motion.p>

        <motion.div
          className="mt-4 text-xs text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>Desenvolvido com React, FastAPI e muito ☕</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;