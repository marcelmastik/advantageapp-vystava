# Kiosek OTEC — prezentace produktů

Statická webová aplikace (kiosek) pro řadu OTEC / Advantage-FL. Návštěvník si
prohlédne produkt a přes tlačítko **„Chci prezentaci produktu na e-mail“**
zadá své údaje. Poptávka se uloží do **Supabase**, kde u každého záznamu vidíte,
**o který produkt jde** (např. že na produktu *CF Series* si vyžádal prezentaci).

Aplikace je čisté HTML/CSS/JS bez buildu — běží přímo na **GitHub Pages**.

## Soubory

| Soubor | Popis |
|---|---|
| `index.html` | vstupní stránka |
| `styles.css` | vzhled kiosku (podle designu) |
| `app.js` | produktová data, vykreslení, odeslání do Supabase |
| `config.js` | **sem doplníte** URL a klíč vašeho Supabase projektu |
| `supabase_setup.sql` | SQL pro vytvoření tabulky poptávek |

---

## 1. Nasazení na GitHub Pages

1. Nahrajte obsah tohoto repozitáře do svého GitHub repa.
2. V repu: **Settings → Pages**.
3. **Source:** `Deploy from a branch`.
4. **Branch:** `main` (nebo vaše větev) a složka `/ (root)` → **Save**.
5. Za chvíli poběží web na `https://<uzivatel>.github.io/<repo>/`.

Do té doby web funguje i lokálně — stačí otevřít `index.html`, případně:
```bash
python3 -m http.server 8000   # http://localhost:8000
```

---

## 2. Nastavení Supabase

1. Vytvořte projekt na <https://supabase.com>.
2. **SQL Editor → New query** → vložte obsah `supabase_setup.sql` → **Run**.
   Tím vznikne tabulka `presentation_requests` a bezpečnostní pravidlo (RLS),
   které povolí pouze **vkládání** poptávek z webu.
3. **Project Settings → API** → zkopírujte:
   - **Project URL**
   - **anon public** klíč
4. Vložte je do `config.js`:
   ```js
   window.APP_CONFIG = {
     SUPABASE_URL: "https://xxxxxxxx.supabase.co",
     SUPABASE_ANON_KEY: "eyJhbGciOi...",   // klíč "anon public"
     TABLE: "presentation_requests"
   };
   ```
5. Commitněte změnu `config.js` a hotovo.

> **Bezpečnost:** `anon public` klíč je určen do prohlížeče. Díky RLS politice
> lze přes něj do tabulky pouze **vkládat** — nikdo přes něj nemůže data číst
> ani mazat. Nikdy do `config.js` nedávejte `service_role` klíč.

---

## 3. Kde uvidíte poptávky

Supabase → **Table Editor → `presentation_requests`**. Každý řádek obsahuje:

| Sloupec | Význam |
|---|---|
| `created_at` | kdy poptávka přišla |
| `email` | e-mail zájemce (povinné) |
| `jmeno`, `telefon`, `ico` | nepovinné údaje |
| `gdpr_souhlas` | souhlas se zpracováním |
| `product_id` | id produktu, např. `cf-series` |
| **`product_name`** | **název produktu, na který chce prezentaci — např. `CF Series`** |

Takže když je zájemce na produktu **X** a odešle formulář, uvidíte v databázi
řádek s `product_name = X`. Podle toho pošlete správnou prezentaci.

---

## Poznámky

- Rozesílku PDF zatím aplikace **neřeší** — pouze ukládá poptávku. Automatické
  odeslání e-mailu lze později doplnit přes Supabase Edge Function / Database
  Webhook.
- Produkty a jejich texty jsou v `app.js` v poli `PRODUCTS`.
