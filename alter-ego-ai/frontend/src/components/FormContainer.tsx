import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FormContainerProps {
  categoryId: string;
  categoryName: string;
  questions: Array<{
    id: string;
    question: string;
    type: 'text' | 'select' | 'scale' | 'multiselect';
    options?: string[];
    min?: number;
    max?: number;
    minLabel?: string;
    maxLabel?: string;
  }>;
  onSubmit: (responses: Record<string, any>) => Promise<void>;
  isLoading: boolean;
}

export const FormContainer: React.FC<FormContainerProps> = ({
  categoryId,
  categoryName,
  questions,
  onSubmit,
  isLoading,
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [error, setError] = useState('');

  const handleAnswer = (value: any) => {
    setAnswers(prev => ({ ...prev, [questions[currentQuestion].id]: value }));
  };

  const handleNext = () => {
    if (!answers[questions[currentQuestion].id]) {
      setError('Por favor responde esta pregunta');
      return;
    }
    setError('');
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      await onSubmit(answers);
    } catch (err) {
      setError('Error al enviar el formulario. Inténtalo de nuevo.');
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];

  const renderInput = () => {
    switch (currentQ.type) {
      case 'text':
        return (
          <textarea
            value={answers[currentQ.id] || ''}
            onChange={(e) => handleAnswer(e.target.value)}
            className="cyber-input w-full h-32 resize-none text-lg"
            placeholder="Escribe tu respuesta..."
          />
        );
      case 'select':
        return (
          <div className="grid grid-cols-2 gap-3">
            {currentQ.options?.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className={`p-4 border transition-all duration-300 ${
                  answers[currentQ.id] === option
                    ? 'border-cyan-400 bg-cyan-400/20 text-cyan-400 shadow-neon-cyan'
                    : 'border-gray-700 hover:border-purple-500 hover:bg-purple-500/10'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        );
      case 'scale':
        return (
          <div className="space-y-6">
            <div className="flex justify-between text-sm text-gray-400">
              <span>{currentQ.minLabel || currentQ.min}</span>
              <span>{currentQ.maxLabel || currentQ.max}</span>
            </div>
            <input
              type="range"
              min={currentQ.min}
              max={currentQ.max}
              value={answers[currentQ.id] || Math.floor((currentQ.min! + currentQ.max!) / 2)}
              onChange={(e) => handleAnswer(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="text-center text-3xl font-bold text-cyan-400">
              {answers[currentQ.id] || Math.floor((currentQ.min! + currentQ.max!) / 2)}
            </div>
          </div>
        );
      case 'multiselect':
        return (
          <div className="grid grid-cols-2 gap-3">
            {currentQ.options?.map((option) => {
              const selected = (answers[currentQ.id] || []).includes(option);
              return (
                <button
                  key={option}
                  onClick={() => {
                    const current = answers[currentQ.id] || [];
                    if (selected) {
                      handleAnswer(current.filter((o: string) => o !== option));
                    } else {
                      handleAnswer([...current, option]);
                    }
                  }}
                  className={`p-4 border transition-all duration-300 ${
                    selected
                      ? 'border-purple-500 bg-purple-500/20 text-purple-400 shadow-neon-purple'
                      : 'border-gray-700 hover:border-cyan-500 hover:bg-cyan-500/10'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="cyber-card rounded-xl p-8 max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold cyber-text neon-text-cyan mb-2">
          {categoryName}
        </h2>
        <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-400 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <p className="text-sm text-gray-400 mt-2">
          Pregunta {currentQuestion + 1} de {questions.length}
        </p>
      </div>

      {/* Question */}
      <div className="mb-8">
        <h3 className="text-xl text-gray-200 mb-6">{currentQ.question}</h3>
        {renderInput()}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 border border-red-500/50 bg-red-500/10 rounded-lg text-red-400">
          {error}
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={handleBack}
          disabled={currentQuestion === 0 || isLoading}
          className={`px-6 py-3 border transition-all ${
            currentQuestion === 0
              ? 'border-gray-700 text-gray-600 cursor-not-allowed'
              : 'border-gray-600 hover:border-cyan-400 hover:text-cyan-400'
          }`}
        >
          ← Atrás
        </button>

        <button
          onClick={handleNext}
          disabled={isLoading}
          className="cyber-button px-8 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Analizando...' : currentQuestion === questions.length - 1 ? 'Finalizar' : 'Siguiente'}
        </button>
      </div>

      {/* Simulation notice */}
      <p className="mt-6 text-xs text-gray-500 text-center">
        ℹ️ Modo simulación activo - Los análisis son generados automáticamente
      </p>
    </motion.div>
  );
};
