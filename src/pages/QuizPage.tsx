import React from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Product, Translation } from '../types';
import { Quiz } from '../components/Quiz';

interface QuizPageProps {
  t: Translation;
  onAddToCart?: (p: Product) => void;
}

export const QuizPage = ({ t, onAddToCart }: QuizPageProps) => {
  const [params] = useSearchParams();
  const hair = params.get('hair');
  return (
    <div
      style={{
        backgroundColor: '#F5F0EB',
        minHeight: '100vh',
        padding: '48px 16px',
      }}
    >
      {/* La clé repart à zéro si la réponse transmise change. */}
      <div key={hair ?? ''}>
        <Quiz t={t} onAddToCart={onAddToCart} initialHair={hair} />
      </div>
    </div>
  );
};
