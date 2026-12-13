// Préfixe les liens internes avec le "base" du site (GitHub Pages).
export const u = (p: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${p}`;
