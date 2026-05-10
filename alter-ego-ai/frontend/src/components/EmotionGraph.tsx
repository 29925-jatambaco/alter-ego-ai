import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import type { EmotionTrend } from '../types';

interface EmotionGraphProps {
  data: EmotionTrend[];
}

export const EmotionGraph: React.FC<EmotionGraphProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <div className="cyber-card rounded-xl p-8 text-center">
        <p className="text-gray-400">No hay datos emocionales disponibles</p>
        <p className="text-sm text-gray-500 mt-2">Completa formularios para ver tu gráfico emocional</p>
      </div>
    );
  }

  return (
    <div className="cyber-card rounded-xl p-6">
      <h3 className="text-xl font-bold cyber-text neon-text-pink mb-6">
        Tendencias Emocionales
      </h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="category" 
            tick={{ fill: '#888', fontSize: 12 }}
            tickAngle={-45}
          />
          <YAxis 
            domain={[0, 10]} 
            tick={{ fill: '#888' }}
            label={{ value: 'Estabilidad', angle: -90, position: 'insideLeft', fill: '#888' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a2e',
              border: '1px solid #ff00ff',
              borderRadius: '8px',
              color: '#e0e0e0',
            }}
            labelStyle={{ color: '#ff00ff' }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#ff00ff"
            strokeWidth={3}
            dot={{ 
              fill: '#1a1a2e',
              stroke: '#ff00ff',
              strokeWidth: 2,
              r: 6
            }}
            activeDot={{ 
              r: 8,
              fill: '#ff00ff'
            }}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="text-center p-4 border border-gray-700 rounded-lg">
          <p className="text-gray-400 text-xs mb-1">Promedio</p>
          <p className="text-2xl font-bold neon-text-pink">
            {(data.reduce((acc, d) => acc + d.score, 0) / data.length).toFixed(1)}
          </p>
        </div>
        <div className="text-center p-4 border border-gray-700 rounded-lg">
          <p className="text-gray-400 text-xs mb-1">Máximo</p>
          <p className="text-2xl font-bold text-green-400">
            {Math.max(...data.map(d => d.score))}
          </p>
        </div>
        <div className="text-center p-4 border border-gray-700 rounded-lg">
          <p className="text-gray-400 text-xs mb-1">Mínimo</p>
          <p className="text-2xl font-bold text-red-400">
            {Math.min(...data.map(d => d.score))}
          </p>
        </div>
      </div>
    </div>
  );
};
