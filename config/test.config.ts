export const testConfig = {
  routes: {
    home: '/',
    products: '/products',
    cart: '/view_cart',
    login: '/login',
    contactUs: '/contact_us',
    checkout: '/checkout',
    payment: '/payment',
  },
  apiEndpoints: {
    productsList: '/api/productsList',
    searchProduct: '/api/searchProduct',
    createAccount: '/api/createAccount',
    deleteAccount: '/api/deleteAccount',
  },
  timeouts: {
    navigation: 30000,
    action: 15000,
    expect: 10000,
  },
  adDomains: [
    'googlesyndication.com',
    'doubleclick.net',
    'googleadservices.com',
    'adservice.google.com',
    'pagead2.googlesyndication.com',
    'fundingchoicesmessages.google.com',
  ],
} as const;
