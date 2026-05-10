import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import type { DashboardStats, ProgressData, RecentAnalysis } from '../types';

interface DashboardProps {
  stats: DashboardStats;
  progress: ProgressData;
  onCategorySelect: (categoryId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, progress, onCategorySelect }) => {
  const categoryIcons: Record<string, string> = {
    personalidad: '🎭',
    emociones: '💫',
    recuerdos: '💭',
    gustos: '❤️',
    relaciones: '🤝',
    decisiones: '⚖️',
    rutina: '📅',
    valores: '🌟',
  };

  return (
    <div className="space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="cyber-card rounded-xl p-6 border-l-4 border-cyan-400"
        >
          <h3 className="text-gray-400 text-sm mb-2">Completado</h3>
          <p className="text-3xl font-bold neon-text-cyan">{stats.completion_percentage}%</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="cyber-card rounded-xl p-6 border-l-4 border-purple-500"
        >
          <h3 className="text-gray-400 text-sm mb-2">Formularios</h3>
          <p className="text-3xl font-bold neon-text-purple">{stats.total_forms_completed}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="cyber-card rounded-xl p-6 border-l-4 border-pink-500"
        >
          <h3 className="text-gray-400 text-sm mb-2">Analizados</h3>
          <p className="text-3xl font-bold neon-text-pink">{stats.analyzed_forms}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cyber-card rounded-xl p-6 border-l-4 border-yellow-400"
        >
          <h3 className="text-gray-400 text-sm mb-2">Rasgos</h3>
          <p className="text-3xl font-bold text-yellow-400">{progress.traits_identified}</p>
        </motion.div>
      </div>

      {/* Category Progress */}
      <div className="cyber-card rounded-xl p-6">
        <h3 className="text-xl font-bold cyber-text neon-text-cyan mb-6">Progreso por Categoría</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {progress.categories.map((cat, index) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => !cat.completed && onCategorySelect(cat.id)}
              disabled={cat.completed}
              className={`p-4 rounded-lg border transition-all ${
                cat.completed
                  ? 'border-green-500/50 bg-green-500/10 cursor-default'
                  : 'border-gray-700 hover:border-cyan-400 hover:bg-cyan-400/10 cursor-pointer'
              }`}
            >
              <div className="text-3xl mb-2">{cat.icon || categoryIcons[cat.id] || '📋'}</div>
              <h4 className="font-semibold text-sm">{cat.name}</h4>
              {cat.completed ? (
                <span className="text-xs text-green-400">✓ Completado</span>
              ) : (
                <span className="text-xs text-gray-400">Pendiente</span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Activity Chart */}
      {stats.activity_last_7_days.some(d => d.count > 0) && (
        <div className="cyber-card rounded-xl p-6">
          <h3 className="text-xl font-bold cyber-text neon-text-purple mb-6">Actividad (7 días)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={stats.activity_last_7_days}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="date" tick={{ fill: '#888' }} tickFormatter={(d) => d.slice(5)} />
              <YAxis tick={{ fill: '#888' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a2e',
                  border: '1px solid #bd00ff',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="count" fill="#bd00ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Emotion Stability Trend */}
      {stats.emotion_stability_trend.length > 0 && (
        <div className="cyber-card rounded-xl p-6">
          <h3 className="text-xl font-bold cyber-text neon-text-pink mb-6">Estabilidad Emocional</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={stats.emotion_stability_trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="category" tick={{ fill: '#888' }} tickAngle={-45} />
              <YAxis domain={[0, 10]} tick={{ fill: '#888' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a2e',
                  border: '1px solid #ff00ff',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#ff00ff"
                strokeWidth={2}
                dot={{ fill: '#ff00ff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Recent Analyses */}
      {stats.recent_analyses.length > 0 && (
        <div className="cyber-card rounded-xl p-6">
          <h3 className="text-xl font-bold cyber-text neon-text-cyan mb-6">Análisis Recientes</h3>
          <div className="space-y-4">
            {stats.recent_analyses.map((analysis, index) => (
              <motion.div
                key={analysis.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 border border-gray-700 rounded-lg hover:border-purple-500 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{categoryIcons[analysis.category]}</span>
                    <span className="font-semibold text-cyan-400 capitalize">{analysis.category}</span>
                    {analysis.is_simulation && (
                      <span className="text-xs px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded">
                        Simulación
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(analysis.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-300 text-sm">{analysis.summary}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
