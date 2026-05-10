import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Dashboard as DashboardComponent } from '../components/Dashboard';
import { FormContainer } from '../components/FormContainer';
import { EmotionGraph } from '../components/EmotionGraph';
import {
  getDashboardStats,
  getProgressData,
  getCategories,
  submitFormResponse,
  getEmotionTimeline,
} from '../services/api';
import type { Category, DashboardStats, ProgressData, EmotionTrend } from '../types';
import { FORM_QUESTIONS } from '../types';

export const DashboardPage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [emotionData, setEmotionData] = useState<EmotionTrend[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'emotions'>('dashboard');

  useEffect(() => {
    if (!userId) {
      navigate('/');
      return;
    }
    loadData();
  }, [userId]);

  const loadData = async () => {
    if (!userId) return;
    
    try {
      const [statsData, progressData, categoriesData, emotionData] = await Promise.all([
        getDashboardStats(parseInt(userId)),
        getProgressData(parseInt(userId)),
        getCategories(),
        getEmotionTimeline(parseInt(userId)),
      ]);
      
      setStats(statsData);
      setProgress(progressData);
      setCategories(categoriesData.categories);
      setEmotionData(emotionData.timeline || []);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleFormSubmit = async (responses: Record<string, any>) => {
    if (!userId || !selectedCategory) return;
    
    setIsLoading(true);
    try {
      await submitFormResponse({
        user_id: parseInt(userId),
        category: selectedCategory,
        responses,
      });
      
      // Reload data
      await loadData();
      setSelectedCategory(null);
    } catch (error) {
      console.error('Error submitting form:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToDashboard = () => {
    setSelectedCategory(null);
  };

  const currentCategory = categories.find(c => c.id === selectedCategory);
  const currentQuestions = selectedCategory ? FORM_QUESTIONS[selectedCategory] : [];

  return (
    <div className="min-h-screen cyber-grid">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold cyber-text">
              <span className="neon-text-cyan">ALTER</span>{' '}
              <span className="neon-text-purple">EGO</span>{' '}
              <span className="neon-text-pink">AI</span>
            </h1>
            {selectedCategory && (
              <button
                onClick={handleBackToDashboard}
                className="px-4 py-2 text-sm border border-gray-600 hover:border-cyan-400 transition-colors"
              >
                ← Volver al Dashboard
              </button>
            )}
          </div>
          
          {!selectedCategory && stats && (
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-gray-400">Progreso Total</p>
                <p className="text-lg font-bold neon-text-cyan">{stats.completion_percentage}%</p>
              </div>
              <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.completion_percentage}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {selectedCategory && currentCategory ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <FormContainer
                categoryId={selectedCategory}
                categoryName={currentCategory.name}
                questions={currentQuestions}
                onSubmit={handleFormSubmit}
                isLoading={isLoading}
              />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Tabs */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-6 py-3 border transition-all ${
                    activeTab === 'dashboard'
                      ? 'border-cyan-400 bg-cyan-400/20 text-cyan-400'
                      : 'border-gray-700 hover:border-purple-500'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('emotions')}
                  className={`px-6 py-3 border transition-all ${
                    activeTab === 'emotions'
                      ? 'border-pink-400 bg-pink-400/20 text-pink-400'
                      : 'border-gray-700 hover:border-purple-500'
                  }`}
                >
                  Emociones
                </button>
              </div>

              {/* Content */}
              {activeTab === 'dashboard' && stats && progress && (
                <DashboardComponent
                  stats={stats}
                  progress={progress}
                  onCategorySelect={handleCategorySelect}
                />
              )}

              {activeTab === 'emotions' && (
                <EmotionGraph data={emotionData} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>Alter Ego AI © 2024 - Descubre quién eres realmente</p>
          <p className="mt-2 text-xs">
            {stats?.recent_analyses.some(a => a.is_simulation) && (
              <span className="text-yellow-500">⚠️ Modo simulación activo</span>
            )}
          </p>
        </div>
      </footer>
    </div>
  );
};
