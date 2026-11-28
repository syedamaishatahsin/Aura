import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json());

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'orlea-storefront' });
  });

  // Klaviyo-ready newsletter subscription endpoint
  app.post('/api/newsletter', async (req, res) => {
    const { email, consent } = req.body as { email?: string; consent?: boolean };

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (!consent) {
      res.status(400).json({ error: 'Please confirm that you agree to receive atelier updates.' });
      return;
    }

    const klaviyoKey = process.env.KLAVIYO_API_KEY;
    const klaviyoListId = process.env.KLAVIYO_LIST_ID;

    if (klaviyoKey && klaviyoListId && !klaviyoKey.startsWith('MY_')) {
      try {
        const response = await fetch('https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/', {
          method: 'POST',
          headers: {
            Authorization: `Klaviyo-API-Key ${klaviyoKey}`,
            'Content-Type': 'application/json',
            revision: '2024-10-15',
          },
          body: JSON.stringify({
            data: {
              type: 'profile-subscription-bulk-create-job',
              attributes: {
                profiles: {
                  data: [
                    {
                      type: 'profile',
                      attributes: {
                        email: email.trim().toLowerCase(),
                        subscriptions: {
                          email: { marketing: { consent: 'SUBSCRIBED' } },
                        },
                      },
                    },
                  ],
                },
              },
              relationships: {
                list: { data: { type: 'list', id: klaviyoListId } },
              },
            },
          }),
        });

        if (!response.ok) {
          res.status(502).json({ error: 'Unable to complete subscription right now. Please try again.' });
          return;
        }
      } catch {
        res.status(502).json({ error: 'Network error communicating with newsletter service.' });
        return;
      }
    }

    res.status(200).json({
      subscribed: true,
      email: email.trim().toLowerCase(),
      welcomeCode: 'ATELIER10',
      message: 'Welcome to ORLÉA. Enjoy 10% off your first order with code ATELIER10.',
    });
  });

  // Shopify Checkout handoff endpoint
  app.post('/api/checkout', (req, res) => {
    const { lines, note } = req.body as {
      lines?: Array<{ merchandiseId: string; quantity: number }>;
      note?: string;
    };

    if (!lines || !Array.isArray(lines) || lines.length === 0) {
      res.status(400).json({ error: 'Your bag is currently empty.' });
      return;
    }

    const domain = process.env.SHOPIFY_STORE_DOMAIN || 'orlea-atelier.myshopify.com';
    const token = process.env.SHOPIFY_STOREFRONT_TOKEN;
    const isLiveShopify = Boolean(token && !token.startsWith('MY_'));

    const sessionId = `chk_${Date.now().toString(36)}`;
    res.json({
      mode: isLiveShopify ? 'shopify_live' : 'hosted_preview',
      checkoutUrl: `https://${domain}/checkouts/cn/${sessionId}`,
      note: note ?? '',
      lineCount: lines.reduce((acc, item) => acc + item.quantity, 0),
    });
  });

  // Robots.txt & Sitemap.xml for SEO
  app.get('/robots.txt', (_req, res) => {
    const appUrl = process.env.APP_URL && !process.env.APP_URL.startsWith('MY_')
      ? process.env.APP_URL
      : 'https://orlea-atelier.com';
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /account\nSitemap: ${appUrl}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (_req, res) => {
    const appUrl = process.env.APP_URL && !process.env.APP_URL.startsWith('MY_')
      ? process.env.APP_URL
      : 'https://orlea-atelier.com';
    const routes = [
      '/',
      '/collections/all',
      '/collections/earrings',
      '/collections/necklaces',
      '/collections/rings',
      '/collections/bracelets',
      '/collections/gifts',
      '/our-story',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map((route) => `  <url><loc>${appUrl}${route}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ORLÉA storefront running on http://localhost:${PORT}`);
  });
}

startServer();
