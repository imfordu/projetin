import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DevicePhoneMobileIcon, ComputerDesktopIcon } from '@heroicons/react/24/outline';
import useSound from 'use-sound';

const DeviceDetectionModal = ({ isOpen, onClose }) => {
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [playClick] = useSound('/sounds/click.mp3', { volume: 0.5 });

  useEffect(() => {
    if (isOpen) {
      // Auto-detecta o dispositivo
      const isMobile = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const isTablet = /(ipad|tablet|playbook|silk)|(android(?!.*mobile))/i.test(navigator.userAgent);
      
      if (isMobile || isTablet) {
        setSelectedDevice('mobile');
      } else {
        setSelectedDevice('desktop');
      }
    }
  }, [isOpen]);

  const handleDeviceSelect = (device) => {
    try {
      playClick();
    } catch (error) {
      console.warn('Erro ao tocar som:', error);
    }
    
    localStorage.setItem('userDevice', device);
    onClose(device);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-85"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-gray-800 p-8 rounded-2xl max-w-md mx-4 text-center shadow-2xl border border-purple-500/20"
            style={{ boxShadow: '0 0 30px rgba(168, 85, 247, 0.3)' }}
          >
            <motion.h2 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-2xl font-bold text-purple-400 mb-4"
              style={{ textShadow: '0 0 8px rgba(168, 85, 247, 0.5)' }}
            >
              Hora da sua primeira quest!
            </motion.h2>
            
            <motion.p 
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-300 mb-8 text-lg"
            >
              Você está usando um celular ou PC?
            </motion.p>
            
            <div className="flex gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDeviceSelect('mobile')}
                className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all duration-300 ${
                  selectedDevice === 'mobile' 
                    ? 'border-white bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                    : 'border-purple-500 bg-purple-700 text-white hover:bg-purple-600'
                }`}
                style={{
                  boxShadow: selectedDevice === 'mobile' 
                    ? '0 0 20px rgba(168, 85, 247, 0.6)' 
                    : '0 0 10px rgba(122, 0, 204, 0.4)'
                }}
              >
                <DevicePhoneMobileIcon className="w-8 h-8 mb-2" />
                <span className="font-semibold">Celular</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDeviceSelect('desktop')}
                className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all duration-300 ${
                  selectedDevice === 'desktop' 
                    ? 'border-white bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                    : 'border-purple-500 bg-purple-700 text-white hover:bg-purple-600'
                }`}
                style={{
                  boxShadow: selectedDevice === 'desktop' 
                    ? '0 0 20px rgba(168, 85, 247, 0.6)' 
                    : '0 0 10px rgba(122, 0, 204, 0.4)'
                }}
              >
                <ComputerDesktopIcon className="w-8 h-8 mb-2" />
                <span className="font-semibold">PC</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DeviceDetectionModal;