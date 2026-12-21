import { DEFAULT_DESCRIPTION, SITE_NAME, type PageSeoInput } from './site';

export const PAGE_SEO = {
  home: {
    title: `${SITE_NAME} | HoloAdvent Mystique Merch`,
    description:
      'Shop Zoooki Collabs HoloAdvent Mystique merch: exclusive T-shirts, notebooks, standees, keychains, and hoodies designed with Hololive Advent artists.',
    path: '/campaign',
    type: 'website',
  },
  about: {
    title: `About | ${SITE_NAME}`,
    description:
      'Learn about Zoooki Collabs, our mission, and the artists behind exclusive Hololive Advent merchandise and collectibles.',
    path: '/about',
    type: 'website',
  },
  contacts: {
    title: `Contacts | ${SITE_NAME}`,
    description:
      'Contact Zoooki Collabs for customer support, order questions, and artist partnership proposals.',
    path: '/contacts',
    type: 'website',
  },
  cart: {
    title: `Your Bag | ${SITE_NAME}`,
    description:
      'Review the anime merchandise in your Zoooki Collabs bag, update quantities, and continue to checkout.',
    path: '/cart',
    type: 'website',
    noIndex: true,
  },
  checkout: {
    title: `Checkout | ${SITE_NAME}`,
    description:
      'Complete your Zoooki Collabs order with secure checkout, shipping details, and payment.',
    path: '/checkout',
    type: 'website',
    noIndex: true,
  },
  success: {
    title: `Order Successful! | ${SITE_NAME}`,
    description:
      'Your Zoooki Collabs payment succeeded and the order is now processing.',
    path: '/success',
    type: 'website',
    noIndex: true,
  },
  cancel: {
    title: `Order Cancelled | ${SITE_NAME}`,
    description:
      'Your Zoooki Collabs order was cancelled and no payment was processed.',
    path: '/cancel',
    type: 'website',
    noIndex: true,
  },
  fallback: {
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    path: '/',
    type: 'website',
  },
} as const satisfies Record<string, PageSeoInput>;

export function getSuccessSeo(search: string): PageSeoInput {
  const params = new URLSearchParams(search);
  const orderId = params.get('order_id');
  const sessionId = params.get('session_id');
  const isDemo = params.get('demo') === 'true';

  if (orderId) {
    return {
      ...PAGE_SEO.success,
      title: `Order ${orderId} Confirmed | ${SITE_NAME}`,
      description: isDemo
        ? `Demo order ${orderId} was recorded on Zoooki Collabs. No actual payment was processed.`
        : `Order ${orderId} was confirmed on Zoooki Collabs and is now processing.`,
    };
  }

  if (sessionId) {
    return {
      ...PAGE_SEO.success,
      title: `Payment Successful | ${SITE_NAME}`,
      description:
        'Your Zoooki Collabs Stripe payment was successful and the order is being processed.',
    };
  }

  return PAGE_SEO.success;
}

export function getSeoForLocation(pathname: string, search = ''): PageSeoInput {
  switch (pathname) {
    case '/':
    case '/home':
    case '/campaign':
      return PAGE_SEO.home;
    case '/about':
      return PAGE_SEO.about;
    case '/contacts':
      return PAGE_SEO.contacts;
    case '/cart':
      return PAGE_SEO.cart;
    case '/checkout':
      return PAGE_SEO.checkout;
    case '/success':
      return getSuccessSeo(search);
    case '/cancel':
      return PAGE_SEO.cancel;
    default:
      return PAGE_SEO.fallback;
  }
}
