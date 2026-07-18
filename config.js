// ============================================================
//  Supabase konfigurace
// ------------------------------------------------------------
//  Vyplňte hodnoty ze svého Supabase projektu:
//  Supabase → Project Settings → API
//    - Project URL   →  SUPABASE_URL
//    - anon public   →  SUPABASE_ANON_KEY   (klíč "anon", NE service_role!)
//
//  Anon klíč je určen pro veřejné použití v prohlížeči.
//  Bezpečnost zajišťuje RLS politika v Supabase (viz supabase_setup.sql),
//  která povolí pouze vkládání (INSERT) do tabulky poptávek.
// ============================================================
window.APP_CONFIG = {
  SUPABASE_URL: "https://VLOZTE-VAS-PROJEKT.supabase.co",
  SUPABASE_ANON_KEY: "VLOZTE-VAS-ANON-PUBLIC-KLIC",

  // Název tabulky v Supabase, kam se ukládají poptávky.
  TABLE: "presentation_requests"
};
