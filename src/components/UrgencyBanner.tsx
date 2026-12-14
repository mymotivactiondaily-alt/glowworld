import { useState, useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

function getTimeLeft(target: Date) {
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return { days, hours, minutes };
}

export const UrgencyBanner = () => {
  const launchDate = new Date(SITE_CONFIG.launchDate);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(launchDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(launchDate));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!timeLeft) return null;

  const { days, hours, minutes } = timeLeft;

  return (
    <div
      className="w-full text-white text-sm text-center px-4 flex items-center justify-center gap-2 flex-wrap"
      style={{ backgroundColor: '#C8785A', minHeight: '40px', lineHeight: '40px' }}
    >
      <span>
        Ouverture le 1er mars 2026 — Réservez avant le 15 février pour être livré dès le premier jour
      </span>
      <span className="font-semibold">
        — {days}j {hours}h {minutes}min
      </span>
    </div>
  );
};
