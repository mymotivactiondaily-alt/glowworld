import { createHash, timingSafeEqual } from 'node:crypto';
import type { Request, RequestHandler } from 'express';

interface AdminAuthOptions {
  getSecret?: () => string | undefined;
  maxPerClient?: number;
  maxTotal?: number;
  windowMs?: number;
  now?: () => number;
}

// Empreintes de taille fixe : la comparaison ne révèle ni le contenu ni la longueur.
const digest = (value: string) => createHash('sha256').update(value).digest();

// Derrière le proxy de l'hébergeur, seule la DERNIÈRE adresse de X-Forwarded-For est
// ajoutée par le proxy ; les précédentes sont écrites par le visiteur. Même si cet
// en-tête était falsifié (accès sans proxy), la limite globale s'applique toujours.
function clientKey(req: Request): string {
  const forwarded = String(req.headers['x-forwarded-for'] ?? '').split(',').pop()?.trim();
  return forwarded || req.socket.remoteAddress || 'inconnu';
}

/**
 * Contrôle unique des routes admin : en-tête x-admin-key comparé à ADMIN_SECRET_KEY.
 * Refuse tout si la variable est absente. Limite les essais ratés (mémoire du serveur).
 */
export function createAdminAuth({
  getSecret = () => process.env.ADMIN_SECRET_KEY,
  maxPerClient = 5,
  maxTotal = 50,
  windowMs = 15 * 60 * 1000,
  now = Date.now,
}: AdminAuthOptions = {}): RequestHandler {
  const failures = new Map<string, number>();
  let total = 0;
  let resetAt = 0;

  return (req, res, next) => {
    const secret = getSecret();
    const given = req.headers['x-admin-key'];
    if (!secret || typeof given !== 'string' || !given) {
      return res.status(401).json({ error: 'Non autorisé' });
    }

    if (now() >= resetAt) {
      failures.clear();
      total = 0;
      resetAt = now() + windowMs;
    }

    const key = clientKey(req);
    const count = failures.get(key) ?? 0;
    // Bloqué : même la bonne clé est refusée, sinon la limite ne freinerait rien.
    if (count >= maxPerClient || total >= maxTotal) {
      return res.status(429).json({ error: 'Trop d’essais. Réessayez plus tard.' });
    }

    if (!timingSafeEqual(digest(given), digest(secret))) {
      failures.set(key, count + 1);
      total += 1;
      return res.status(401).json({ error: 'Non autorisé' });
    }

    failures.delete(key);
    next();
  };
}
