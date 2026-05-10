import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../services/api';

export const Onboarding: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('El nombre de usuario es requerido');
      return;
    }

    if (username.length < 3) {
      setError('El nombre debe tener al menos 3 caracteres');
      return;
    }

    setIsLoading(true);

    try {
      const user = await createUser({
        username: username.trim(),
        email: email.trim() || undefined,
      });

      // Store user in localStorage
      localStorage.setItem('alterEgoUser', JSON.stringify(user));
      
      // Navigate to dashboard
      navigate(`/dashboard/${user.id}`);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al crear usuario. Inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 cyber-grid">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-cyan-900/5 pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        {/* Logo / Title */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl font-bold cyber-text mb-2"
          >
            <span className="neon-text-cyan">ALTER</span>{' '}
            <span className="neon-text-purple">EGO</span>{' '}
            <span className="neon-text-pink">AI</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-sm"
          >
            Descubre tu perfil psicológico a través de IA
          </motion.p>
        </div>

        {/* Form Card */}
        <div className="cyber-card rounded-xl p-8 border border-gray-700 shadow-neon-purple">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                Nombre de Usuario *
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="cyber-input w-full rounded-lg"
                placeholder="CyberUser2077"
                autoComplete="off"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email <span className="text-gray-500">(opcional)</span>
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="cyber-input w-full rounded-lg"
                placeholder="tu@email.com"
              />
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 border border-red-500/50 bg-red-500/10 rounded-lg text-red-400 text-sm"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="cyber-button w-full py-4 rounded-lg font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Iniciando...
                </span>
              ) : (
                'INICIAR VIAJE'
              )}
            </button>
          </form>

          {/* Features */}
          <div className="mt-8 pt-6 border-t border-gray-700">
            <p className="text-xs text-gray-500 text-center mb-4">Tu alter ego te espera</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2">
                <div className="text-cyan-400 text-xl mb-1">🎯</div>
                <div className="text-xs text-gray-400">8 Categorías</div>
              </div>
              <div className="p-2">
                <div className="text-purple-400 text-xl mb-1">🤖</div>
                <div className="text-xs text-gray-400">IA Analysis</div>
              </div>
              <div className="p-2">
                <div className="text-pink-400 text-xl mb-1">📊</div>
                <div className="text-xs text-gray-400">Dashboard</div>
              </div>
            </div>
          </div>
        </div>

        {/* Simulation notice */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-gray-500 mt-4"
        >
          🔒 Modo simulación activo - No se requiere API key
        </motion.p>
      </motion.div>
    </div>
  );
};
