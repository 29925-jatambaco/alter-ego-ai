import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { healthCheck } from './services/api';
import type { User } from './types';

const App: React.FC = () => {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true);
  const [apiStatus, setApiStatus] = useState<'online' | 'offline'>('offline');

  useEffect(() => {
    // Check if user exists in localStorage
    const storedUser = localStorage.getItem('alterEgoUser');
    
    if (storedUser) {
      try {
        const user: User = JSON.parse(storedUser);
        navigate(`/dashboard/${user.id}`);
        return;
      } catch (e) {
        localStorage.removeItem('alterEgoUser');
      }
    }

    // Check API health
    checkApiHealth();
  }, [navigate]);

  const checkApiHealth = async () => {
    try {
      await healthCheck();
      setApiStatus('online');
    } catch (error) {
      console.error('API offline:', error);
      setApiStatus('offline');
    } finally {
      setIsChecking(false);
    }
  };

  const handleStart = () => {
    navigate('/onboarding');
  };

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center cyber-grid">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-400">Conectando al sistema...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 cyber-grid">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-cyan-900/10 pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative text-center max-w-2xl"
      >
        {/* Animated Logo */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-6xl md:text-8xl font-bold cyber-text mb-4">
            <span className="neon-text-cyan block text-shadow-glow">ALTER</span>
            <span className="neon-text-purple block">EGO</span>
            <span className="neon-text-pink block text-4xl md:text-6xl">AI</span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-gray-300 mb-8 font-light"
        >
          Descubre tu perfil psicológico a través de inteligencia artificial
        </motion.p>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { icon: '🎭', label: '8 Categorías', color: 'cyan' },
            { icon: '🤖', label: 'IA GPT-4', color: 'purple' },
            { icon: '📊', label: 'Dashboard', color: 'pink' },
            { icon: '🔒', label: 'Privado', color: 'yellow' },
          ].map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className={`p-4 border border-gray-700 rounded-lg hover:border-${feature.color}-400 transition-all cursor-default`}
            >
              <div className={`text-3xl mb-2 neon-text-${feature.color}`}>{feature.icon}</div>
              <div className="text-sm text-gray-400">{feature.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStart}
          className="cyber-button px-12 py-4 rounded-lg font-bold text-xl"
        >
          COMENZAR AHORA
        </motion.button>

        {/* Status Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 flex items-center justify-center gap-2"
        >
          <div className={`w-2 h-2 rounded-full ${apiStatus === 'online' ? 'bg-green-400 shadow-neon-cyan' : 'bg-red-400'}`} />
          <span className="text-xs text-gray-500">
            {apiStatus === 'online' ? 'Sistema en línea' : 'Modo offline'}
          </span>
        </motion.div>

        {/* Simulation notice */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-4 text-xs text-gray-600"
        >
          💡 Los análisis se generan automáticamente en modo simulación
        </motion.p>
      </motion.div>
    </div>
  );
};

export default App;
