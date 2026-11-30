// TradeWithMe Global - Supabase browser configuration.
// The publishable key is intended for frontend use. Never place a Supabase
// secret/service_role key in this file.
window.SUPABASE_URL = "https://htszvinwzrijpbyadvan.supabase.co";
window.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_b2ffJzs2SgtfvvIocJ_XUA_Imzq_QRe";

window.getSupabaseClient = function () {
  if (!window.supabase || !window.supabase.createClient) {
    throw new Error("Supabase library did not load. Check your internet connection and refresh.");
  }
  if (!window.__tradeWithMeSupabase) {
    window.__tradeWithMeSupabase = window.supabase.createClient(
      window.SUPABASE_URL,
      window.SUPABASE_PUBLISHABLE_KEY,
      {
        auth: {
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: true,
          flowType: "pkce"
        }
      }
    );
  }
  return window.__tradeWithMeSupabase;
};
