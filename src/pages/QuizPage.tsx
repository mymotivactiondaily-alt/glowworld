import React from 'react';
import type { Product, Translation } from '../types';
import { Quiz } from '../components/Quiz';

interface QuizPageProps {
  t: Translation;
  onAddToCart?: (p: Product) => void;
}

export const QuizPage = ({ t, onAddToCart }: QuizPageProps) => {
  return (
    <div
      style={{
        backgroundColor: '#F5F0EB',
        minHeight: '100vh',
        padding: '48px 16px',
      }}
    >
      <Quiz t={t} onAddToCart={onAddToCart} />
    </div>
  );
};
