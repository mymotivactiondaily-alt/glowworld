import React from 'react';
import type { Translation } from '../types';

// Cadrage 4/3 : la bandelette carrée garde ses 4 clips et ses pointes visibles à toute largeur.
export const ProductPhoto = ({ src, t }: { src: string; t: Translation }) => (
  <figure style={{ margin: 0 }}>
    <img
      src={src}
      width={1024}
      height={1024}
      alt={t.product_photo_alt}
      style={{
        display: 'block',
        width: '100%',
        height: 'auto',
        aspectRatio: '4 / 3',
        objectFit: 'cover',
        objectPosition: '50% 45%',
      }}
    />
    <figcaption style={{ padding: '6px 12px 0', fontSize: '0.875rem', color: 'var(--cacao)' }}>
      {t.photo_ai_note}
    </figcaption>
  </figure>
);
