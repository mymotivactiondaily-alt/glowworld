import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from 'fs';
import { fileURLToPath } from "url";
import Stripe from "stripe";
import dotenv from "dotenv";
import { Resend } from 'resend';
import admin from 'firebase-admin';
import { LAUNCH_OFFER_ACTIVE, LAUNCH_PRICE, REGULAR_PRICE } from './src/constants.js';
import { PRODUCTS, isPurchasable } from './src/constants.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Firebase Admin
let serviceAccount: any = null;
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  // Production (Railway) — JSON dans variable d'environnement
  try {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    console.log("🔑 Firebase: Credentials chargés depuis variable d'environnement.");
  } catch (err) {
    console.error("❌ FIREBASE_SERVICE_ACCOUNT : JSON invalide.", err);
  }
} else if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
  // Local — lire le fichier JSON référencé
  try {
    const keyPath = path.resolve(process.cwd(), process.env.FIREBASE_SERVICE_ACCOUNT_PATH);
    serviceAccount = JSON.parse(fs.readFileSync(keyPath, 'utf-8'));
    console.log(`🔑 Firebase: Credentials chargés depuis ${keyPath}`);
  } catch (err) {
    console.error("❌ Impossible de lire le fichier Firebase Service Account:", err);
  }
}

if (!admin.apps.length) {
  if (serviceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    console.log("✓ Firebase Admin: Initialisé avec succès via Service Account.");
  } else {
    admin.initializeApp({
      projectId: 'glowworld-2026'
    });
    console.log("! Firebase Admin: Initialisé avec Project ID par défaut (Attention: Risque de permission sur Railway).");
  }
}
const db = admin.firestore();

// --- Shopify 2026 Integration (Shipbear/Dianxiaomi) ---
let cachedShopifyToken: string | null = null;

/**
 * Gets a Shopify Admin API Access Token using the Client Credentials grant flow.
 * Caches the token globally for efficiency.
 */
async function getShopifyToken(): Promise<string> {
  try {
    const doc = await db.collection('shopify_tokens').doc('glowworld-2026').get();
    if (doc.exists) {
      const data = doc.data();
      if (data?.token) return data.token;
    }
  } catch (err) {
    console.error("❌ Error fetching Shopify token from Firestore:", err);
  }
  
  const token = process.env.SHOPIFY_ACCESS_TOKEN;
  if (!token) throw new Error('SHOPIFY_ACCESS_TOKEN manquant dans Firestore et dans les variables Railway');
  return token;
}

/**
 * Creates an order in Shopify for dropshipping via Shipbear.
 */
async function createShopifyOrder(orderData: any, session: any) {
  if (!process.env.SHOPIFY_API_KEY) {
    console.warn("⚠️ Shopify: API Key missing, skipping order creation.");
    return;
  }

  try {
    const token = await getShopifyToken();
    const items = JSON.parse(session.metadata?.items || '[]');

    console.log('🔍 Debug Shopify Order creation:');
    console.log('Full session shipping:', JSON.stringify(session.shipping_details));
    console.log('Full session customer:', JSON.stringify(session.customer_details));

    const shipping = session.shipping_details || session.customer_details;
    const address = shipping?.address;

    const shopifyOrder = {
      order: {
        email: orderData.email,
        financial_status: "paid",
        send_receipt: false,
        send_fulfillment_receipt: false,
        note: "GlowWorld 2026 - Blind dropshipping Shipbear",
        line_items: items.map((item: any) => ({
          title: item.name 
            ? (typeof item.name === 'object' ? (item.name.fr || item.name.en || item.name.es) : item.name)
            : item.id,
          quantity: item.qty || 1,
          price: item.price ? String(item.price) : String(LAUNCH_OFFER_ACTIVE ? LAUNCH_PRICE : REGULAR_PRICE), // Dynamic price from metadata
          requires_shipping: true,
        })),
        shipping_address: shipping ? {
          first_name: (session.shipping_details?.name || session.customer_details?.name)?.split(' ')[0] || '',
          last_name: (session.shipping_details?.name || session.customer_details?.name)?.split(' ').slice(1).join(' ') || '',
          address1: address?.line1 || '',
          address2: address?.line2 || '',
          city: address?.city || '',
          zip: address?.postal_code || '',
          country_code: address?.country || 'FR',
        } : undefined,
        tags: "glowworld2026,dropshipping,shipbear"
      }
    };

    console.log(`🏠 Shopify Address Prep: ${JSON.stringify(shopifyOrder.order.shipping_address)}`);
    
    const response = await fetch(
      `https://${process.env.SHOPIFY_STORE_URL}/admin/api/2026-01/orders.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': token,
        },
        body: JSON.stringify(shopifyOrder),
      }
    );
    
    const data: any = await response.json();
    if (data.order?.id) {
      console.log(`✅ Shopify order created: #${data.order.order_number}`);
      await db.collection('orders').doc(session.id).update({
        shopifyOrderId: data.order.id,
        shopifyOrderNumber: data.order.order_number,
      });
    } else {
      console.error('❌ Shopify Order Failed:', JSON.stringify(data));
    }
  } catch(err) {
    console.error('❌ Shopify Integration Error:', err);
  }
}

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || '3000', 10);

  app.get('/shopify/install', (req, res) => {
    const shop = 'glowworld-2026.myshopify.com';
    const clientId = 'afd5865d77cdecc6bd1733fafd82f961';
    const redirectUri = `https://web-production-194108.up.railway.app/shopify/callback`;
    const scopes = 'read_orders,write_orders,read_customers,write_customers';
    const installUrl = `https://${shop}/admin/oauth/authorize?client_id=${clientId}&scope=${scopes}&redirect_uri=${redirectUri}`;
    res.send(`
      <div style="font-family: sans-serif; padding: 20px;">
        <h2>🔗 URL d'installation Shopify générée :</h2>
        <pre style="background: #f4f4f4; padding: 15px; border-radius: 5px; white-space: pre-wrap; word-break: break-all;">${installUrl}</pre>
        <p><a href="${installUrl}" style="display: inline-block; padding: 10px 20px; background: #008060; color: white; text-decoration: none; border-radius: 5px;">Cliquer ici pour installer manuellement</a></p>
      </div>
    `);
  });

  app.get('/shopify/callback', async (req, res) => {
    const { code, shop: incomingShop } = req.query;
    const shop = 'glowworld-2026.myshopify.com';
    console.log(`ℹ️ Shopify Callback: Received request for ${incomingShop}, but forcing ${shop}`);
    const clientId = 'afd5865d77cdecc6bd1733fafd82f961';
    const clientSecret = process.env.SHOPIFY_TOKEN_SECRET;

    if (!clientSecret) {
      console.error("❌ SHOPIFY_TOKEN_SECRET is missing from environment variables.");
    } else {
      console.log(`🔐 SHOPIFY_TOKEN_SECRET is present (length: ${clientSecret.length})`);
    }

    if (!code) return res.status(400).send("Code manquant");

    console.log('Exchanging code for shop:', shop, 'client_id:', clientId);

    try {
      const response = await fetch(`https://${shop}/admin/oauth/access_token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          client_id: clientId, 
          client_secret: clientSecret, 
          code 
        })
      });
      
      const rawText = await response.text();
      console.log('Shopify response:', rawText.substring(0, 200));

      let data: any;
      try {
        data = JSON.parse(rawText);
      } catch (e) {
        return res.status(500).send(`Shopify a renvoyé du HTML au lieu de JSON. Début de réponse : ${rawText.substring(0, 200)}`);
      }
      
      if (data.access_token) {
        await db.collection('shopify_tokens').doc('glowworld-2026').set({
          token: data.access_token,
          updatedAt: admin.firestore.FieldValue.serverTimestamp()
        });
        console.log('✅ Shopify token generated and saved to Firestore:', data.access_token);
        res.send(`
          <div style="font-family: sans-serif; padding: 20px;">
            <h2>✅ Token généré avec succès !</h2>
            <p>Le token a été sauvegardé dans Firestore.</p>
            <div style="background: #f4f4f4; padding: 15px; border-radius: 5px; word-break: break-all;">
              <strong>TOKEN:</strong> <br/>
              <code>${data.access_token}</code>
            </div>
            <p style="margin-top: 20px;">Vous pouvez maintenant fermer cette fenêtre.</p>
          </div>
        `);
      } else {
        res.status(500).send(`Erreur Shopify : ${JSON.stringify(data)}`);
      }
    } catch (err) {
      console.error("❌ OAuth Callback Error:", err);
      res.status(500).send("Erreur lors de l'échange du token.");
    }
  });

  app.get('/shopify/get-token', async (req, res) => {
    const shop = 'glowworld-2026.myshopify.com';
    const clientId = 'afd5865d77cdecc6bd1733fafd82f961';
    const clientSecret = process.env.SHOPIFY_API_SECRET;

    console.log(`🔐 Shopify: Tentative d'échange direct pour ${shop}...`);

    try {
      const response = await fetch(`https://${shop}/admin/oauth/access_token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          client_id: clientId, 
          client_secret: clientSecret, 
          grant_type: 'client_credentials' 
        })
      });
      const data = await response.json() as any;
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: "Erreur lors de l'appel Shopify", details: err });
    }
  });

  async function sendPurchaseToGA4(orderData: any, session: any): Promise<void> {
    const measurementId = process.env.GA4_MEASUREMENT_ID;
    const apiSecret = process.env.GA4_API_SECRET;

    if (!measurementId || !apiSecret) {
      console.warn("⚠️ GA4: Missing GA4_MEASUREMENT_ID or GA4_API_SECRET, skipping tracking.");
      return;
    }

    try {
      const clientId = (orderData.userId && orderData.userId !== 'guest') 
        ? orderData.userId 
        : orderData.orderId;

      const payload = {
        client_id: clientId,
        events: [
          {
            name: 'purchase',
            params: {
              currency: orderData.currency ? orderData.currency.toUpperCase() : 'EUR',
              value: orderData.amount,
              transaction_id: orderData.orderId,
              items: (orderData.items || []).map((item: any) => ({
                item_id: item.id,
                item_name: item.name?.fr || item.name || 'GlowWorld product',
                price: item.price,
                quantity: item.quantity || 1
              }))
            }
          }
        ]
      };

      await fetch(
        `https://www.google-analytics.com/mp/collect?measurement_id=${measurementId}&api_secret=${apiSecret}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      );

      console.log(`📊 GA4 Purchase tracked for ${orderData.orderId} - ${orderData.amount} ${orderData.currency}`);
    } catch (error) {
      console.error(`❌ GA4 Tracking Error for ${orderData.orderId}:`, error);
    }
  }

  // Webhook needs raw response
  app.post("/api/webhook", express.raw({ type: 'application/json' }), async (req, res) => {
    console.log("🔔 Stripe Webhook: Requête reçue.");
    const sig = req.headers['stripe-signature'] as string;
    let event;

    if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
      console.error("❌ Webhook Error: Configurations manquantes (Stripe ou Secret).");
      return res.status(400).send("Webhook configurations missing");
    }

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err: any) {
      console.error(`❌ Webhook Error (Signature/Format): ${err.message}`);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    console.log(`✅ Webhook Event: ${event.type}`);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      console.log(`📦 Session ${session.id}: Traitement de la commande...`);

      // 1. Save Order to Firestore
      const orderData = {
        orderId: session.id,
        customerId: session.customer,
        userId: (session as any).metadata?.userId || 'guest',
        email: session.customer_details?.email,
        amount: session.amount_total ? session.amount_total / 100 : 0,
        currency: session.currency,
        status: 'paid',
        items: JSON.parse((session as any).metadata?.items || '[]'),
        shipping: {
          name: session.customer_details?.name || null,
          address: session.customer_details?.address || null
        },
        exported: false,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      };

      try {
        await db.collection('orders').doc(session.id).set(orderData);
        console.log(`💾 Session ${session.id}: Commande enregistrée dans Firestore.`);

        // 2. Clear Cart in Firestore if userId exists
        if (session.metadata?.userId && session.metadata?.userId !== 'guest') {
          await db.collection('carts').doc(session.metadata.userId).set({ items: [], updatedAt: new Date().toISOString() });
          console.log(`🧹 Session ${session.id}: Panier vidé pour l'utilisateur ${session.metadata.userId}.`);
        }
      } catch (dbErr) {
        console.error(`❌ Firestore Error (Session ${session.id}):`, dbErr);
      }

      // 3. Create Shopify Order for Dropshipping (Async, non-blocking)
      createShopifyOrder(orderData, session).catch(err => {
        console.error(`❌ Shopify Trigger Error (Session ${session.id}):`, err);
      });

      // 4. Send Thank You Email
      if (resend && orderData.email) {
        try {
          console.log(`📧 Session ${session.id}: Envoi de l'email à ${orderData.email}...`);
          await resend.emails.send({
            from: 'GlowWorld 2026 <contact@glowworld2026.com>',
            to: orderData.email,
            subject: 'Confirmation de votre commande GlowWorld 2026 🎇',
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                <h1 style="color: #002395; text-align: center;">Merci pour votre commande !</h1>
                <p>Bonjour,</p>
                <p>Nous avons bien reçu votre paiement de <strong>${orderData.amount}€</strong> pour votre commande <strong>${session.id.slice(-8)}</strong>.</p>
                <p>Votre Bracelet LED Sound Reactive + Compagnon IA sera expédié dans les prochaines 24 heures vers <strong>${orderData.shipping?.address?.city || 'votre adresse'}, ${orderData.shipping?.address?.country || ''}</strong>.</p>
                <hr />
                <p style="font-size: 12px; color: #666; text-align: center;">GlowWorld 2026 - L'émotion en temps réel.</p>
              </div>
            `
          });
          console.log(`✅ Session ${session.id}: Email envoyé.`);
        } catch (emailErr) {
          console.error(`❌ Email Error (Session ${session.id}):`, emailErr);
        }
      }

      // 5. Send Purchase to GA4
      sendPurchaseToGA4(orderData, session).catch(err => {
        console.error(`❌ GA4 Trigger Error (Session ${session.id}):`, err);
      });
    }

    res.json({ received: true });
  });

  app.use(express.json());

  // API Route for Stripe Checkout
  app.post("/api/create-checkout-session", async (req, res) => {
    if (!stripe) {
      return res.status(500).json({ error: "Stripe is not configured on the server." });
    }

    try {
      const { items, lang, userId, userEmail } = req.body;

      console.log("Checkout request:", { 
        hasUserEmail: !!userEmail, 
        userEmailType: typeof userEmail,
        itemsCount: items?.length,
        lang
      });

      // Seuls les produits du catalogue actuellement en vente peuvent être payés.
      const sellable = (item: any) => PRODUCTS.some((p) => p.id === item?.id && isPurchasable(p));
      if (!Array.isArray(items) || items.length === 0 || !items.every(sellable)) {
        return res.status(400).json({ error: "Unknown or unavailable product in cart." });
      }

      const origin = req.headers.origin || `https://${req.headers.host}`;

      const lineItems = items.map((item: any) => ({
        price_data: {
          currency: "eur",
          product_data: {
            name: item.name[lang as 'fr' | 'en' | 'es'] || item.name.fr,
            // Only send absolute URLs to Stripe
            images: item.image && item.image.startsWith('http') ? [item.image] : [],
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      }));

      const sessionConfig: any = {
        payment_method_types: ["card"],
        line_items: lineItems,
        mode: "payment",
        success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/cancel`,
        customer_creation: 'always',
        metadata: {
          userId: userId || 'guest',
          items: JSON.stringify(items.map((i: any) => ({ id: i.id, qty: i.quantity, price: i.price }))).slice(0, 490)
        },
        locale: lang === 'fr' ? 'fr' : lang === 'es' ? 'es' : 'en',
        shipping_address_collection: {
          allowed_countries: ['FR', 'BE', 'CH', 'CA', 'ES', 'US', 'GB', 'DE', 'IT', 'NL'],
        },
        allow_promotion_codes: true,
        billing_address_collection: 'required',
        invoice_creation: { enabled: true },
      };

      if (userEmail && typeof userEmail === 'string' && userEmail.includes('@') && userEmail.trim().length > 3) {
        sessionConfig.customer_email = userEmail.trim();
      }

      const session = await stripe.checkout.sessions.create(sessionConfig);

      res.json({ id: session.id, url: session.url });
    } catch (error: any) {
      console.error("Stripe Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Welcome Email Route for new registrations
  app.post("/api/welcome-email", async (req, res) => {
    const { email, displayName } = req.body;
    if (!email || !resend) return res.status(400).json({ error: "Missing data" });
    try {
      await resend.emails.send({
        from: 'GlowWorld 2026 <contact@glowworld2026.com>',
        to: email,
        subject: '🎇 Bienvenue chez GlowWorld 2026 !',
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:20px;background:#0a0f1e;color:white;border-radius:12px;">
            <h1 style="color:#003399;text-align:center;">Bienvenue ${displayName || ''} ! 🎇</h1>
            <p>Merci de rejoindre GlowWorld 2026 — la technologie au service de la passion du foot.</p>
            <p>Votre compte est maintenant actif. Vous pouvez dès maintenant :</p>
            <ul>
              <li>🛒 Commander votre bracelet LED</li>
              <li>📦 Suivre vos commandes</li>
              <li>⚡ Recevoir les offres exclusives</li>
            </ul>
            <div style="text-align:center;margin-top:30px;">
              <a href="https://www.glowworld2026.com/catalog" style="background:#003399;color:white;padding:12px 30px;border-radius:8px;text-decoration:none;font-weight:bold;">
                Découvrir la boutique
              </a>
            </div>
            <p style="font-size:12px;color:#666;text-align:center;margin-top:30px;">GlowWorld 2026 - L'émotion en temps réel.</p>
          </div>
        `
      });
      res.json({ success: true });
    } catch (err: any) {
      console.error("Welcome Email Error:", err);
    }
  });

  // ============================================
  // FAN PAGE - Request Access (Magic Link)
  // ============================================
  app.post("/api/fan/request-access", async (req, res) => {
    try {
      const { email, country } = req.body;

      if (!email || !country) {
        return res.status(400).json({ error: "missing_fields" });
      }

      const ADMIN_EMAILS = [
        'mymotivactiondaily@gmail.com'
      ];

      const emailToCheck = email.toLowerCase().trim();

      // ÉTAPE 0 — WHITELIST ADMIN (vérifier EN PREMIER)
      if (!ADMIN_EMAILS.includes(emailToCheck)) {
        // ÉTAPE 1 — Pour les autres emails : Récupérer TOUTES les commandes paid
        const ordersSnapshot = await db.collection('orders')
          .where('email', '==', emailToCheck)
          .where('status', '==', 'paid')
          .get();

        if (ordersSnapshot.empty) {
          console.log(`🚫 Fan access refused: no order for ${email}`);
          return res.json({ success: false, error: "no_order" });
        }

        // ÉTAPE 2 : Construire la liste de tous les product IDs achetés
        const purchasedProductIds: string[] = [];
        ordersSnapshot.forEach(doc => {
          const order = doc.data();
          if (order.items && Array.isArray(order.items)) {
            order.items.forEach((item: any) => {
              if (item.id) purchasedProductIds.push(item.id);
            });
          }
        });

        // ÉTAPE 3 : Mapper le country reçu en body vers son product ID correspondant
        const COUNTRY_TO_PRODUCT: Record<string, string> = {
          france: 'france-pro',
          brazil: 'brazil-pro',
          usa: 'usa-pro',
          argentina: 'argentina-pro',
          mexico: 'mexico-pro',
          canada: 'canada-pro',
          portugal: 'portugal-pro',
          spain: 'spain-pro'
        };

        const UNIVERSAL_PACKS = [
          'supporter-pack',
          'family-pack-pro',
          'team-pack-pro',
          'host-edition'
        ];

        const requiredProductId = COUNTRY_TO_PRODUCT[country.toLowerCase()];

        // ÉTAPE 4 : Vérifier que le product ID du pays est dans la liste OU pack universel
        const hasAccess = UNIVERSAL_PACKS.some(id => purchasedProductIds.includes(id)) || 
                          (requiredProductId && purchasedProductIds.includes(requiredProductId));

        // ÉTAPE 5 — Si non trouvé
        if (!hasAccess) {
          console.log(`🚫 Fan access refused: country mismatch for ${email} (requested: ${country})`);
          return res.json({ success: false, error: "no_order_for_country" });
        }
      }

      // 2. Générer un token unique (75 jours validity)
      const token = `fan_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
      const expiresAt = Date.now() + (75 * 24 * 60 * 60 * 1000);

      // 3. Sauvegarder dans Firestore collection fan_tokens
      await db.collection('fan_tokens').doc(token).set({
        email: email.toLowerCase().trim(),
        country,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        expiresAt,
        used: false,
      });

      // 4. Envoyer magic link par email via Resend
      if (resend) {
        const origin = req.headers.origin || `https://${req.headers.host}`;
        const magicLink = `${origin}/fan/${country}?token=${token}`;

        await resend.emails.send({
          from: 'GlowWorld 2026 <contact@glowworld2026.com>',
          to: email,
          subject: '🎇 Votre accès Fan Zone GlowWorld 2026',
          html: `
          <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px;background:#0a0f1e;color:white;border-radius:12px;">
            <h1 style="color:#003399;text-align:center;">Accès Fan Zone débloqué 🎇</h1>
            <p>Bonjour,</p>
            <p>Cliquez sur le bouton ci-dessous pour accéder à votre espace Fan exclusif.</p>
            <div style="text-align:center;margin:30px 0;">
              <a href="${magicLink}" style="background:#003399;color:white;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;">
                Accéder à ma Fan Zone
              </a>
            </div>
            <p style="font-size:12px;color:#999;">Ce lien est valable 75 jours. Ne le partagez pas.</p>
            <p style="font-size:12px;color:#666;text-align:center;margin-top:30px;">GlowWorld 2026 - L'émotion en temps réel.</p>
          </div>
        `
        });
        console.log(`✅ Fan access granted: magic link sent to ${email}`);
      }

      return res.json({ success: true });
    } catch (err: any) {
      console.error("❌ Fan request-access Error:", err);
      return res.status(500).json({ success: false, error: "server_error" });
    }
  });

  // ============================================
  // FAN PAGE - Verify Token
  // ============================================
  app.get("/api/fan/verify-token", async (req, res) => {
    try {
      const token = req.query.token as string;
      if (!token) return res.json({ valid: false });

      const doc = await db.collection('fan_tokens').doc(token).get();
      if (!doc.exists) return res.json({ valid: false });

      const data = doc.data();
      if (!data) return res.json({ valid: false });

      // Token expiré ?
      if (data.expiresAt && Date.now() > data.expiresAt) {
        return res.json({ valid: false, reason: 'expired' });
      }

      return res.json({ valid: true, email: data.email, country: data.country });
    } catch (err: any) {
      console.error("❌ Fan verify-token Error:", err);
      return res.json({ valid: false });
    }
  });

  // Admin Route for fetching recent orders
  app.get("/api/admin/orders", async (req, res) => {
    const adminKey = req.headers['x-admin-key'];
    if (!adminKey || adminKey !== process.env.ADMIN_SECRET_KEY) {
      return res.status(401).json({ error: "Non autorisé" });
    }
    try {
      const snapshot = await db.collection('orders')
        .orderBy('createdAt', 'desc')
        .limit(20)
        .get();
      const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      res.json(orders);
    } catch (err: any) {
      console.error("Admin Orders Error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // Administration Route for Exporting CSV
  app.post("/api/export-csv", async (req, res) => {
    const adminKey = req.headers['x-admin-key'];

    if (!adminKey || adminKey !== process.env.ADMIN_SECRET_KEY) {
      return res.status(401).json({ error: "Non autorisé. Clé admin invalide ou manquante." });
    }

    try {
      const ordersSnapshot = await db.collection('orders')
        .where('exported', '==', false)
        .get();

      if (ordersSnapshot.empty) {
        return res.status(404).json({ message: "Aucune nouvelle commande à exporter." });
      }

      const orders = ordersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as any }));

      // CSV Generation (RFC 4180 compliant)
      const headers = ["Order ID", "Email", "Amount", "Currency", "Status", "Items", "Shipping Name", "Address", "City", "Postal Code", "Country", "Date"];
      const csvRows = orders.map(order => {
        const itemsStr = order.items.map((i: any) => `${i.name} (x${i.qty})`).join('; ');
        const rowData = [
          order.orderId || '',
          order.email || '',
          order.amount || 0,
          order.currency || 'eur',
          order.status || 'paid',
          itemsStr,
          order.shipping?.name || '',
          order.shipping?.address?.line1 || '',
          order.shipping?.address?.city || '',
          order.shipping?.address?.postal_code || '',
          order.shipping?.address?.country || '',
          order.createdAt && typeof order.createdAt.toDate === 'function'
            ? order.createdAt.toDate().toISOString()
            : new Date().toISOString()
        ];
        // Escape quotes and wrap in quotes
        return rowData.map(val => `"${String(val).replace(/"/g, '""')}"`).join(',');
      });

      const csvContent = [headers.join(','), ...csvRows].join('\n');

      // Update Firestore: Mark as exported in a single batch
      const batch = db.batch();
      ordersSnapshot.docs.forEach(doc => {
        batch.update(doc.ref, { exported: true });
      });
      await batch.commit();

      // Send Email via Resend with attachment
      if (resend) {
        try {
          await resend.emails.send({
            from: 'GlowWorld 2026 Admin <contact@glowworld2026.com>',
            to: 'contact@glowworld2026.com',
            subject: `📦 Export Commandes - ${new Date().toLocaleDateString('fr-FR')}`,
            text: `Bonjour,\n\nVeuillez trouver ci-joint l'export CSV des ${orders.length} nouvelles commandes.\n\nNombre de commandes : ${orders.length}\nDate de l'export : ${new Date().toLocaleString('fr-FR')}\n\nCordialement,\nLe système GlowWorld 2026`,
            attachments: [
              {
                filename: `commandes_${new Date().toISOString().split('T')[0]}.csv`,
                content: Buffer.from(csvContent),
              }
            ]
          });
          console.log(`✓ Export CSV: Email envoyé à contact@glowworld2026.com (${orders.length} commandes).`);
        } catch (emailErr) {
          console.error("❌ Export Email Error:", emailErr);
        }
      }

      // Return CSV to browser for direct download
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename=commandes_${new Date().toISOString().split('T')[0]}.csv`);
      res.status(200).send(csvContent);

    } catch (error: any) {
      console.error("❌ Export Route Error:", error);
      res.status(500).json({ error: "Erreur lors de la génération de l'export." });
    }
  });

  // Proxy football-data.org (désactivé — pivot extensions capillaires)
  // app.get('/api/football/matches', async (req, res) => {
  //   const { teamId, status, limit } = req.query;
  //   const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  //   if (!apiKey) return res.status(500).json({ error: 'API key manquante' });
  //   try {
  //     const url = `https://api.football-data.org/v4/teams/${teamId}/matches?status=${status}&limit=${limit || 1}`;
  //     const response = await fetch(url, { headers: { 'X-Auth-Token': apiKey } });
  //     const data = await response.json();
  //     res.json(data);
  //   } catch (err: any) {
  //     res.status(500).json({ error: err.message });
  //   }
  // });

  // app.get('/api/football/standings', async (req, res) => {
  //   const { competition } = req.query;
  //   const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  //   if (!apiKey) return res.status(500).json({ error: 'API key manquante' });
  //   try {
  //     const url = `https://api.football-data.org/v4/competitions/${competition}/standings`;
  //     const response = await fetch(url, { headers: { 'X-Auth-Token': apiKey } });
  //     const data = await response.json();
  //     res.json(data);
  //   } catch (err: any) {
  //     res.status(500).json({ error: err.message });
  //   }
  // });

  app.get('/sitemap.xml', (req, res) => {
    res.setHeader('Content-Type', 'application/xml');
    res.sendFile(path.join(__dirname, 'public', 'sitemap.xml'));
  });

  app.get('/robots.txt', (req, res) => {
    res.setHeader('Content-Type', 'text/plain');
    res.sendFile(path.join(__dirname, 'public', 'robots.txt'));
  });

  // === FAN CHAT IA (Phase 1A) — désactivé pivot extensions capillaires ===
  // const { registerFanChatRoute } = await import('./src/server/routes/fanChat.js');
  // const { registerAdminTestMascotsRoute } = await import('./src/server/routes/adminTestMascots.js');
  // registerFanChatRoute(app);
  // registerAdminTestMascotsRoute(app);
  // console.log("✅ Fan Chat IA routes mounted");

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
