import { createClient } from '@supabase/supabase-js';
// Clé "publishable" : publique par conception, protégée par les règles RLS de la base.
export const supabase = createClient(
  'https://osgbwveqvyvnxujcegxa.supabase.co',
  'sb_publishable_E4ex7lCIycINPPhCNUSacA_G88pI03y'
);
export const esc = (t: unknown) =>
  String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
export async function utilisateur() {
  const { data } = await supabase.auth.getUser();
  return data.user;
}
