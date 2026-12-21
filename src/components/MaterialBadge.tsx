import type { Product, Translation } from '../types';

/** Pastille de matière : même style pour les deux, aucune n'est mise en avant. */
export const MaterialBadge = ({ material, t }: { material: Product['material']; t: Translation }) => (
  <span
    style={{
      display: 'inline-block',
      backgroundColor: 'var(--ivory)',
      border: '1px solid var(--terracotta)',
      borderRadius: '99px',
      color: 'var(--terra-ink)',
      fontSize: '0.7rem',
      fontWeight: 700,
      padding: '2px 8px',
    }}
  >
    {material === 'remy' ? t.badge_remy : t.badge_synthetic}
  </span>
);
