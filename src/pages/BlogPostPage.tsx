import type { Translation } from '../types';

interface BlogPostPageProps {
  t: Translation;
}

export const BlogPostPage = (_props: BlogPostPageProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Bientôt disponible</p>
    </div>
  );
};
