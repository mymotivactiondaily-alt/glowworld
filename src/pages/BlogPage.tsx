import type { Translation } from '../types';

interface BlogPageProps {
  t: Translation;
}

export const BlogPage = (_props: BlogPageProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Bientôt disponible</p>
    </div>
  );
};
