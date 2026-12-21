import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product, Translation } from '../types';
import { PRODUCTS } from '../constants';
import { ProductPhoto } from './ProductPhoto';

interface QuizProps {
  t: Translation;
  onAddToCart?: (p: Product) => void;
  /** Réponse à la question 1 déjà donnée sur l'accueil : le quiz reprend à la question 2. */
  initialHair?: string | null;
}

interface Answer {
  value: string;
  label?: string;
  labelKey?: keyof Translation;
}

interface Question {
  key: string;
  titleKey: keyof Translation;
  answers: Answer[];
}

export const questions: Question[] = [
  {
    key: 'hair',
    titleKey: 'quiz_q1',
    answers: [
      { value: 'fins', labelKey: 'quiz_q1_fine' },
      { value: 'moyens', labelKey: 'quiz_q1_medium' },
      { value: 'epais', labelKey: 'quiz_q1_thick' },
    ],
  },
  {
    key: 'goal',
    titleKey: 'quiz_q2',
    answers: [
      { value: 'volume', label: 'Plus de volume' },
      { value: 'longueur', label: 'Plus de longueur' },
      { value: 'couleur', label: 'Une touche de couleur' },
      { value: 'rapidite', label: 'Rapidité avant tout' },
    ],
  },
  {
    key: 'exp',
    titleKey: 'quiz_q3',
    answers: [
      { value: 'debutante', label: 'Débutante (première fois)' },
      { value: 'quelque', label: "Quelques essais" },
      { value: 'habi', label: 'Habituée des extensions' },
    ],
  },
  {
    key: 'budget',
    titleKey: 'quiz_q4',
    answers: [
      { value: 'mini', label: 'Petit budget (< 20 €)' },
      { value: 'moyen', label: 'Moyen (20–35 €)' },
      { value: 'confort', label: 'Confort (> 35 €)' },
    ],
  },
  {
    key: 'time',
    titleKey: 'quiz_q5',
    answers: [
      { value: 'express', label: 'Express (< 2 min)' },
      { value: 'standard', label: 'Standard (5–10 min)' },
    ],
  },
];

function getRecommendation(answers: Record<string, string>): { product: Product; reason: string } {
  const { goal, exp, budget, time } = answers;

  let productId = 'clip-set-5';
  let reason = "Notre best-seller polyvalent, idéal pour commencer.";

  if (goal === 'rapidite' || time === 'express') {
    productId = 'halo-extension';
    reason = "Pose en moins d'une minute, sans clip ni colle. La plus rapide.";
  } else if (exp === 'debutante' && budget === 'confort') {
    productId = 'kit-starter';
    reason = "Tout ce qu'il faut pour débuter sans erreur, avec guide illustré.";
  } else if (exp === 'debutante' && budget === 'mini') {
    productId = 'clip-1-piece';
    reason = "Idéal pour tester les extensions à petit prix.";
  } else if (goal === 'couleur' && budget === 'confort') {
    productId = 'clip-set-balayage-roux';
    reason = "Un dégradé roux cuivré prêt à poser, zéro décoloration.";
  } else if (goal === 'couleur') {
    productId = 'clip-balayage';
    reason = "Un balayage naturel sans salon, à poser en 5 minutes.";
  } else if (goal === 'volume' && answers.hair === 'fins') {
    productId = 'clip-set-5';
    reason = "+40 % de volume, léger et naturel pour les cheveux fins.";
  } else if (goal === 'longueur' && (exp === 'habi' || answers.hair === 'epais')) {
    productId = 'clip-set-8';
    reason = "Couverture totale, 8 pièces pour un résultat salon professionnel.";
  }

  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS.find((p) => p.id === 'clip-set-5')!;
  return { product, reason };
}

export const Quiz = ({ t, onAddToCart, initialHair }: QuizProps) => {
  // Valeur inconnue (ex. URL modifiée) : début normal à la question 1.
  const preset = questions[0].answers.some((a) => a.value === initialHair) ? initialHair! : null;
  const [step, setStep] = useState(preset ? 1 : 0);
  const [answers, setAnswers] = useState<Record<string, string>>(
    preset ? { [questions[0].key]: preset } : {},
  );
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [result, setResult] = useState<{ product: Product; reason: string } | null>(null);

  const currentQuestion = questions[step];
  const progress = ((step + 1) / questions.length) * 100;

  const handleSelect = (value: string) => {
    setSelectedAnswer(value);
  };

  const handleNext = () => {
    if (!selectedAnswer) return;
    const newAnswers = { ...answers, [currentQuestion.key]: selectedAnswer };
    setAnswers(newAnswers);
    setSelectedAnswer(null);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setResult(getRecommendation(newAnswers));
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
      setSelectedAnswer(answers[questions[step - 1].key] || null);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers({});
    setSelectedAnswer(null);
    setResult(null);
  };

  const lang = t._lang as 'fr' | 'en' | 'es';

  if (result) {
    const name = result.product.name[lang] || result.product.name.fr;
    return (
      <div
        style={{
          maxWidth: '560px',
          margin: '0 auto',
          textAlign: 'center',
          padding: '32px 16px',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--serif)',
            fontSize: '1.6rem',
            color: '#8B5E3C',
            marginBottom: '24px',
          }}
        >
          {t.quiz_result_title}
        </h2>

        {/* Product card */}
        <div
          style={{
            backgroundColor: '#fff',
            borderRadius: '16px',
            border: '2px solid #C4714A',
            overflow: 'hidden',
            marginBottom: '24px',
          }}
        >
          {result.product.image ? (
            <ProductPhoto src={result.product.image} t={t} />
          ) : (
            <div
              style={{
                backgroundColor: '#D4B896',
                height: '180px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                color: '#8B5E3C',
                fontWeight: 600,
              }}
            >
              [PHOTO PRODUIT]
            </div>
          )}
          <div style={{ padding: '20px' }}>
            <h3
              style={{
                fontFamily: 'var(--serif)',
                fontSize: '1.2rem',
                color: '#8B5E3C',
                marginBottom: '8px',
              }}
            >
              {name}
            </h3>
            <p
              style={{
                color: '#C4714A',
                fontStyle: 'italic',
                fontSize: '0.9rem',
                marginBottom: '12px',
              }}
            >
              {result.reason}
            </p>
            <div
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#C4714A',
                marginBottom: '20px',
              }}
            >
              {result.product.price.toFixed(2)} €
            </div>

            {onAddToCart && result.product.isAvailable !== false && (
              <button
                onClick={() => onAddToCart(result.product)}
                style={{
                  backgroundColor: '#C4714A',
                  color: '#F5F0EB',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '14px 28px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  width: '100%',
                  marginBottom: '12px',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = '#8B5E3C';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = '#C4714A';
                }}
              >
                {t.quiz_result_cta}
              </button>
            )}
            <Link
              to="/catalog"
              style={{
                display: 'block',
                color: '#8B5E3C',
                textDecoration: 'underline',
                fontSize: '0.9rem',
              }}
            >
              {t.quiz_result_browse}
            </Link>
          </div>
        </div>

        <button
          onClick={handleRestart}
          style={{
            background: 'none',
            border: '1px solid #D4B896',
            borderRadius: '8px',
            padding: '10px 20px',
            color: '#8B5E3C',
            cursor: 'pointer',
            fontSize: '0.875rem',
          }}
        >
          {t.quiz_restart}
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: '560px',
        margin: '0 auto',
        padding: '32px 16px',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(1.4rem, 4vw, 2rem)',
            color: '#8B5E3C',
            marginBottom: '8px',
          }}
        >
          {t.quiz_title}
        </h1>
        <p style={{ color: '#8B5E3C', opacity: 0.75, fontSize: '0.95rem' }}>
          {t.quiz_subtitle}
        </p>
      </div>

      {/* Progress bar */}
      <div
        style={{
          backgroundColor: '#D4B896',
          borderRadius: '99px',
          height: '6px',
          marginBottom: '8px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#C4714A',
            height: '100%',
            width: `${progress}%`,
            transition: 'width 0.3s ease',
            borderRadius: '99px',
          }}
        />
      </div>
      <div
        style={{
          textAlign: 'right',
          fontSize: '0.8rem',
          color: '#8B5E3C',
          opacity: 0.7,
          marginBottom: '24px',
        }}
      >
        {step + 1} / {questions.length}
      </div>

      {/* Question */}
      <h2
        style={{
          fontFamily: 'var(--serif)',
          fontSize: '1.3rem',
          color: '#8B5E3C',
          marginBottom: '20px',
        }}
      >
        {t[currentQuestion.titleKey] as string}
      </h2>

      {/* Answers */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
        {currentQuestion.answers.map((answer) => (
          <button
            key={answer.value}
            onClick={() => handleSelect(answer.value)}
            style={{
              backgroundColor: selectedAnswer === answer.value ? '#C4714A' : '#fff',
              color: selectedAnswer === answer.value ? '#F5F0EB' : '#8B5E3C',
              border: `2px solid ${selectedAnswer === answer.value ? '#C4714A' : '#D4B896'}`,
              borderRadius: '8px',
              padding: '14px 20px',
              fontSize: '1rem',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s',
              fontWeight: selectedAnswer === answer.value ? 600 : 400,
            }}
          >
            {answer.labelKey ? t[answer.labelKey] : answer.label}
          </button>
        ))}
      </div>

      {/* Navigation buttons */}
      <div style={{ display: 'flex', gap: '12px' }}>
        {step > 0 && (
          <button
            onClick={handleBack}
            style={{
              flex: 1,
              backgroundColor: 'transparent',
              border: '1px solid #D4B896',
              borderRadius: '8px',
              padding: '14px',
              color: '#8B5E3C',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
          >
            {t.quiz_back}
          </button>
        )}
        <button
          onClick={handleNext}
          disabled={!selectedAnswer}
          style={{
            flex: 2,
            backgroundColor: selectedAnswer ? '#C4714A' : '#D4B896',
            border: 'none',
            borderRadius: '8px',
            padding: '14px',
            color: '#F5F0EB',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: selectedAnswer ? 'pointer' : 'not-allowed',
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => {
            if (selectedAnswer) (e.currentTarget as HTMLElement).style.backgroundColor = '#8B5E3C';
          }}
          onMouseLeave={(e) => {
            if (selectedAnswer) (e.currentTarget as HTMLElement).style.backgroundColor = '#C4714A';
          }}
        >
          {step === questions.length - 1 ? t.quiz_see_result : t.quiz_next}
        </button>
      </div>
    </div>
  );
};
