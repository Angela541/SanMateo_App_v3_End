export const VERCEL_PROXY = "";
export const DIRECT_BASE = "https://c1f8b6c8-b2ef-4a6c-a331-ff9cc689560e-00-22gyc9exall1t.kirk.replit.dev:3000";
export const BASE_URL = VERCEL_PROXY || DIRECT_BASE;
export const API = {
  HEALTH: `${BASE_URL}/healthz`,
  SPLASH: `${BASE_URL}/api/splash`,
  BANNERS: `${BASE_URL}/banners`,
  LOGIN: `${BASE_URL}/login`,
  REGISTER: `${BASE_URL}/register`,
  CATALOGO: `${BASE_URL}/catalogo`,
  PRODUCTO: (id) => `${BASE_URL}/producto/${id}`,
  BUSCAR: (q) => `${BASE_URL}/buscar?q=${encodeURIComponent(q)}`,
  CARRITO_POST: `${BASE_URL}/carrito`,
  CARRITO_GET: (correo) => `${BASE_URL}/carrito?correo=${encodeURIComponent(correo)}`
};
