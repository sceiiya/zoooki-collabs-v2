import type { VercelRequest, VercelResponse } from '@vercel/node';

interface Product {
  id: number;
  collection: string;
  title: string;
  type: string;
  price: number;
  stocks: number;
  sold: number;
  description: string;
  image: string;
  artist: string;
  artistlink: string;
}

const products: Product[] = [
  {
    id: 1,
    collection: "T-shirt Collection: Emotion Elegance Series",
    title: "Radiant Embrace Tee",
    type: "T-shirt",
    price: 2500,
    stocks: 900,
    sold: 0,
    description: "Immerse yourself in the brilliance of emotions with the Radiant Embrace Tee, a design inspired by Koseki Bijou.",
    image: "bibooZeroEgg.jpg",
    artist: "E G G",
    artistlink: "https://twitter.com/zero0ix"
  },
  {
    id: 2,
    collection: "Notebook Collection: Chronicles of Novella Notebook",
    title: "Whimsical Tales: Shiori's Chronicles Notebook Set",
    type: "Notebook Set",
    price: 3000,
    stocks: 900,
    sold: 0,
    description: "Chronicle your own tales with the Chronicles of Novella Notebook set.",
    image: "shioriSaiha.jpg",
    artist: "saiha",
    artistlink: "https://twitter.com/318_Saiha"
  },
  {
    id: 3,
    collection: "Display: Abyssgard Chaos Charms",
    title: "Twins' Playful Enchantment",
    type: "Acrylic Standee",
    price: 4000,
    stocks: 900,
    sold: 0,
    description: "Channel the whimsical chaos of the Abyssgard twins with the Whimsical Chaos Display.",
    image: "fuwamocoQ12.jpg",
    artist: "Q12",
    artistlink: "https://twitter.com/q12_flamingo"
  },
  {
    id: 4,
    collection: "Keychain: Radiant Emotion Keychain",
    title: "Bimbo's Charm",
    type: "Keychain",
    price: 2000,
    stocks: 900,
    sold: 0,
    description: "Carry the brilliance of emotions with the Radiant Emotion Keychain.",
    image: "bibooDecrilus.jpg",
    artist: "Decrilus",
    artistlink: "https://twitter.com/decrilus"
  },
  {
    id: 5,
    collection: "Warmth Hoodie: Menhara Embrace",
    title: "Shiorin's Innocent Embrace",
    type: "Hoodie",
    price: 5500,
    stocks: 900,
    sold: 0,
    description: "Be with Shiori and enjoy the everlasting gentle 'innocent' embrace!",
    image: "shioriSakana.jpg",
    artist: "魚",
    artistlink: "https://twitter.com/sakanaillusts"
  }
];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { bag, domain, email, name } = req.body;

    if (!bag || !Array.isArray(bag) || bag.length === 0) {
      return res.status(400).json({ error: 'Invalid bag' });
    }

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeSecretKey) {
      return res.status(200).json({
        demo_mode: true,
        message: 'Demo mode: No Stripe key configured. Processing locally.',
        order_id: `demo_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      });
    }

    const Stripe = (await import('stripe')).default;
    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: '2025-05-28.basil',
    });

    const bagProducts = products.filter((p) => bag.includes(p.id));

    if (bagProducts.length === 0) {
      return res.status(400).json({ error: 'No valid products in bag' });
    }

    const lineItems = bagProducts.map((product) => ({
      price_data: {
        currency: 'jpy',
        product_data: {
          name: product.title,
          images: [`${domain}/images/products/${product.image}`],
        },
        unit_amount: product.price,
      },
      quantity: 1,
    }));

    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: 'payment',
      success_url: `${domain}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${domain}/cancel?session_id={CHECKOUT_SESSION_ID}`,
      customer_email: email,
      metadata: {
        customer_name: name,
      },
    });

    return res.status(200).json({ checkout_url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return res.status(200).json({
      demo_mode: true,
      message: 'Fallback to demo mode due to error.',
      order_id: `demo_${Date.now()}_${Math.random().toString(36).substring(7)}`,
    });
  }
}
