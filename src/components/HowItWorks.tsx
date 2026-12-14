import type { Translation } from '../types';

interface HowItWorksProps {
  t: Translation;
}

const CombIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-10 h-10">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 10h2v7M7 10h2v7M11 10h2v7M15 10h2v7M19 10h2v7" />
  </svg>
);

const ClipIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-10 h-10">
    <rect x="6" y="3" width="12" height="18" rx="2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6M9 11h6M9 15h4" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 8l-2 2 2 2" />
  </svg>
);

const HairIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-10 h-10">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2c-2 2-3 5-3 8s1 6 3 8" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2c2 2 3 5 3 8s-1 6-3 8" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6c1 1 1.5 3 1.5 6S7 16 6 18" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 6c-1 1-1.5 3-1.5 6s.5 4 1.5 6" />
  </svg>
);

export const HowItWorks = ({ t }: HowItWorksProps) => {
  const steps = [
    { icon: <CombIcon />, title: t.how_step1_t, desc: t.how_step1_d },
    { icon: <ClipIcon />, title: t.how_step2_t, desc: t.how_step2_d },
    { icon: <HairIcon />, title: t.how_step3_t, desc: t.how_step3_d },
  ];

  return (
    <section id="how-it-works" className="py-16 px-4" style={{ backgroundColor: '#F5EFE8' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="text-3xl md:text-4xl mb-12 text-center"
          style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#1A1A1A' }}
        >
          {t.how_title}
        </h2>
        <div className="flex flex-col md:flex-row gap-10 md:gap-6">
          {steps.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center text-center gap-4">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#FFFFFF', color: '#C8785A' }}
              >
                {step.icon}
              </div>
              <div>
                <div
                  className="text-xs font-bold tracking-widest mb-1 uppercase"
                  style={{ color: '#C8785A' }}
                >
                  Étape {i + 1}
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: '#1A1A1A' }}>
                  {step.title}
                </h3>
                <p className="text-sm" style={{ color: '#6B5B4E' }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
