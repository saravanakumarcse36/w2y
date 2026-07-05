/**
 * Centralized route paths — never hardcode a path string in a component;
 * import from here so renaming a route is a one-file change.
 */
export const ROUTES = {
  home: '/',
  food: '/food',
  grocery: '/grocery',
  electronics: '/electronics',
  login: '/login',
  register: '/register',
  account: '/account',
  orders: '/account/orders',
  support: '/support',
  faq: '/support/faq',
  checkout: '/checkout',
} as const;
