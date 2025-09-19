import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LoadingScreen from '../components/LoadingScreen';
import DeviceDetectionModal from '../components/DeviceDetectionModal';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showDeviceModal, setShowDeviceModal] = useState(false);

  useEffect(() => {
    // Verifica se o usuário já selecionou um dispositivo
    const userDevice = localStorage.getItem('userDevice');
    if (!userDevice) {
      setShowDeviceModal(true);
    }
  }, []);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  const handleDeviceSelection = (device) => {
    setShowDeviceModal(false);
    console.log(`Dispositivo selecionado: ${device}`);
  };

  if (isLoading) {
    return <LoadingScreen onLoadComplete={handleLoadComplete} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900"
    >
      <DeviceDetectionModal 
        isOpen={showDeviceModal} 
        onClose={handleDeviceSelection} 
      />
      
      <Header />
      
      <main className="relative">
        <Hero />
      </main>
      
      <Footer />
    </motion.div>
  );
};

export default HomePage;