import { Link } from 'react-router-dom';
import type { Translation } from '../types';

interface BlogPostPageProps {
  t: Translation;
}

export const BlogPostPage = (_props: BlogPostPageProps) => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center" style={{ backgroundColor: '#FDFAF6' }}>
      <p className="text-sm mb-4" style={{ color: '#6B5B4E' }}>
        Articles à venir
      </p>
      <Link
        to="/blog"
        className="text-sm font-medium underline"
        style={{ color: '#C8785A' }}
      >
        Retour au blog
      </Link>
    </div>
  );
};
