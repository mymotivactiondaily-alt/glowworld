import type { Translation } from '../types';
import { BLOG_POSTS } from '../constants';

interface BlogPageProps {
  t: Translation;
}

export const BlogPage = (_props: BlogPageProps) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center" style={{ backgroundColor: '#FDFAF6' }}>
      <h1
        className="text-4xl md:text-5xl mb-4"
        style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#1A1A1A' }}
      >
        Blog
      </h1>
      {BLOG_POSTS.length === 0 && (
        <div
          className="mt-10 py-16 rounded-2xl border"
          style={{ backgroundColor: '#FFFFFF', borderColor: '#E8E0D8' }}
        >
          <p className="text-sm font-medium" style={{ color: '#6B5B4E' }}>
            Articles à venir
          </p>
          <p className="text-xs mt-2" style={{ color: '#9C8E86' }}>
            Conseils coiffure, tutoriels et tendances capillaires arrivent bientôt.
          </p>
        </div>
      )}
    </div>
  );
};
