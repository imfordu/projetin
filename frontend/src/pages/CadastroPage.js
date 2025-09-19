import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CadastroPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20">
            <h1 className="text-3xl font-bold text-purple-400 mb-8 text-center">
              📝 Cadastro
            </h1>
            
            <form className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2">Nome</label>
                <input
                  type="text"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-400 focus:outline-none text-white"
                  placeholder="Seu nome"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-400 focus:outline-none text-white"
                  placeholder="seu@email.com"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Senha</label>
                <input
                  type="password"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-400 focus:outline-none text-white"
                  placeholder="••••••••"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Confirmar Senha</label>
                <input
                  type="password"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-400 focus:outline-none text-white"
                  placeholder="••••••••"
                />
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
              >
                Criar Conta
              </motion.button>
            </form>
            
            <p className="text-center text-gray-400 mt-6">
              Já tem uma conta?{' '}
              <a href="/login" className="text-purple-400 hover:text-purple-300">
                Faça login
              </a>
            </p>
          </div>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CadastroPage;