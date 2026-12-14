import type { Translation } from '../types';

interface AboutPageProps {
  t: Translation;
}

export const AboutPage = (_props: AboutPageProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Bientôt disponible</p>
    </div>
  );
};
