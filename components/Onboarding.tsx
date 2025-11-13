'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OnboardingProps {
  onComplete: () => void;
}

const slides = [
  {
    title: 'Welcome to Breakup Calculator',
    description: 'Get insights into your relationship health and breakup probability',
    emoji: '💔',
  },
  {
    title: 'Multiple Assessment Tools',
    description: 'Choose from various calculators: Health Score, Red Flags, Patch-Up Probability, and more',
    emoji: '📊',
  },
  {
    title: 'Visual Insights',
    description: 'See your relationship trends through beautiful graphs and charts',
    emoji: '📈',
  },
  {
    title: 'Healing Toolkit',
    description: 'Access coping strategies, journaling prompts, and healing resources',
    emoji: '💚',
  },
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const skip = () => {
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-red-500 to-purple-600 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="flex justify-end mb-4">
          <button
            onClick={skip}
            className="text-gray-500 hover:text-gray-700 text-sm"
          >
            Skip
          </button>
        </div>

        <div className="h-64 flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <div className="text-6xl mb-4">{slides[currentSlide].emoji}</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {slides[currentSlide].title}
              </h2>
              <p className="text-gray-600">{slides[currentSlide].description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-red-500 w-8' : 'bg-gray-300 w-2'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transition-all"
        >
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
        </button>
      </div>
    </div>
  );
}

