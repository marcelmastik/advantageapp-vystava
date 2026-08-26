/* =========================================================================
   Kiosek OTEC — prezentace produktů
   Statická verze pro GitHub Pages. Poptávka se ukládá do Supabase.
   ========================================================================= */

(function () {
  "use strict";

  const B = "https://cdn.sanity.io/images/xgu3crax/production/";

  /* ---- produktová data ---------------------------------------------------- */
  const PRODUCTS = [
    {
      id: "cf-element", name: "CF Element", tagline: "Cenově dostupný základní model",
      img: B + "a4857df34683a4d6c1d3cc84297ebb66021a5a15-2568x3808.jpg?w=1100&fit=max&auto=format",
      segments: ["Strojírenství", "Šperkařství"],
      adv: ["Ekonomický vstup do CF technologie", "Jedna procesní nádoba, ruční separace"],
      desc: "Samostatný stroj pro mokré nebo suché finální obrábění. Stejně kvalitní procesní nádoba s PU obložením jako CF Standard, jen s jednodušší konstrukcí a výbavou.",
      features: [["Modulární systém CF18-Element", "Integrace do výrobní linky, rozšíření dle růstu produkce."], ["Kontinuální / dávkový režim", "Přepínání procesu přes dotykový panel Schneider."], ["Průmyslová komunikace", "PLC + Profibus / Profinet pro automatizovaný provoz."], ["Reprodukovatelná kvalita", "Diskové odstředivé omílání, Ra ≤ 0,02 µm."]],
      specs: [["Objem nádoby", "18 l"], ["Počet nádob", "1× (PU obložení)"], ["Ovládání", "dotykový panel Schneider"], ["Separace", "ruční jednotka"], ["Komunikace", "Profibus / Profinet"], ["Drsnost", "Ra ≤ 0,02 µm"]]
    },
    {
      id: "cf-series", name: "CF Series", tagline: "Diskové odstředivé omílání",
      img: "img/cf-series.jpg",
      segments: ["Strojírenství", "Automotive", "Medical", "Dental", "Šperkařství", "Aditivní výroba"],
      adv: ["12 modelů od 1×9 do 4×50", "Až 20× účinnější než vibrační omílání"],
      desc: "Modulární kotoučové omílací stroje pro rychlé a opakovatelné odjehlování, broušení, vyhlazování a leštění. CF Series dosahuje až 20× vyšší účinnosti než konvenční vibrační omílání a umožňuje zpracovávat i velmi malé a citlivé díly.",
      features: [
        ["Až 20× účinnější proces", "Rozdílné odstředivé síly působící na díly a procesní médium vytvářejí výrazně intenzivnější účinek než běžné vibrační omílání."],
        ["Čtyři operace na jednom stroji", "CF Series umožňuje odjehlování, broušení, vyhlazování i leštění. Změnou média a procesních parametrů lze jeden stroj využít pro různé požadované výsledky."],
        ["Bezpečné zpracování velmi malých dílů", "Patentovaný systém spáry lze při mokrém omílání zmenšit až na nulu. Jemné díly ani velmi drobné médium se tak nezachytávají mezi kotoučem a nádobou."],
        ["Modulární řešení pro různé kapacity", "Standardní stroje mohou být vybaveny jednou až čtyřmi procesními nádobami. Systém lze rozšířit o dávkování, oplachování, separaci a automatický návrat média."]
      ],
      modes: [
        ["Mokré omílání", "Směs vody a compoundu průběžně odvádí obroušený materiál. Výsledkem jsou čisté povrchy chráněné proti korozi."],
        ["Suché omílání", "Keramický systém spáry umožňuje používat velmi jemné leštící granuláty pro dosažení hladkého až vysoce lesklého povrchu."],
        ["Automatická separace CF MR", "Po dokončení procesu se díly automaticky oddělí od média. Médium se následně vrátí zpět do procesní nádoby."]
      ],
      audience: [
        ["Soustružnické a frézovací dílny", "Rychlé odstraňování otřepů, broušení a leštění obrobků z ražení, frézování a soustružení. Šperky včetně velmi malých obrobků (Ø 0,5 mm, tloušťka 0,08 mm)."],
        ["Šperkařství a klenotnictví", "Vysoký lesk v hlubokých zákoutích. PLC řízení uloží programy pro různé sady šperků."],
        ["Medical implantáty", "Ra < 0,02 µm bez deformace obrobků — robustní implantační materiály, keramika, umělé hmoty."],
        ["Stomatologie", "Leštění akrylových plastových hmot, amorfních materiálů, skleněného porcelánu, tvrdé pryže. Odstranění otřepů + vyhlazení + leštění v jednom procesu."]
      ],
      specs: [["Počet modelů", "12 (1×9 – 4×50)"], ["Objem nádoby", "9 – 50 l"], ["Hmotnost", "118 – 1 050 kg"], ["Dosažitelná drsnost", "Ra ≤ 0,02 µm"], ["Programová knihovna", "75 programů"], ["Úložiště programů", "5 000"]],
      models: {
        cols: ["Model", "Objem (l)", "Ø nádoby (mm)", "Rozměry Š×H×V (mm)", "Hmotnost (kg)", "Příkon (kVA/V)"],
        rows: [
          ["CF 1×9", "1×9", "257", "810 × 1000 × 1620", "118", "1,2 / 230"],
          ["CF 2×9", "2×9", "257", "1240 × 1000 × 1620", "182", "1,8 / 230"],
          ["CF 3×9", "3×9", "257", "1670 × 1000 × 1620", "220", "3,0 / 230"],
          ["CF 4×9", "4×9", "257", "2200 × 1000 × 1620", "254", "3,6 / 400"],
          ["CF 1×18", "1×18", "333", "880 × 1000 × 1620", "127", "0,9 / 230"],
          ["CF 2×18", "2×18", "333", "1380 × 1000 × 1620", "200", "2,0 / 230"],
          ["CF 3×18", "3×18", "333", "1880 × 1000 × 1620", "234", "3,0 / 230"],
          ["CF 4×18", "4×18", "333", "2405 × 1110 × 1760", "350", "4,5 / 400"],
          ["CF 1×50", "1×50", "485", "1200 × 1535 × 1680", "265", "2,5 / 230"],
          ["CF 2×50", "2×50", "485", "2120 × 1535 × 1680", "450", "5,0 / 400"],
          ["CF 3×50", "3×50", "485", "3040 × 1535 × 1950", "635", "7,5 / 400"],
          ["CF 4×50", "4×50", "485", "3940 × 1535 × 1950", "1050", "10,0 / 400"]
        ]
      }
    },
    {
      id: "cf-oil", name: "CF-Oil", tagline: "Omílání v olejové lázni",
      img: B + "3b53db975d60bfe50d6258d23a7cb19cdf3cccfe-4596x6894.jpg?w=1100&fit=max&auto=format",
      segments: ["Precizní strojírenství", "Nástrojárna", "Automotive", "Aerospace"],
      adv: ["Bez antikorozní konzervace a sušení", "Šrouby Ra 0,25 → 0,05 µm za 60 min"],
      desc: "Jemné odjehlení a vyhlazování s ochranou proti korozi. Pro ocelové a korozí citlivé díly — díky procesu v oleji odpadá odmašťování, sušení i konzervace.",
      features: [["Bez dodatečné konzervace", "Brusná tělíska v oleji chrání obrobky před korozí."], ["Žádné mezičisticí kroky", "Bez odmašťování, čištění procesní vody i sušení."], ["Jemné odjehlení", "Pro precizní díly se slabými sekundárními otřepy."], ["Dlouhá životnost médií", "Olej lze recirkulovat, volitelně přes centrifugu."]],
      specs: [["Počet nádob", "1 – 2"], ["Vystýlka", "PU odolné olejům"], ["Řízení otáček", "frekvenční měnič"], ["Drsnost (bolts)", "0,25 → 0,05 µm"], ["Cyklus (bolts)", "60 min / dávka"], ["Úložiště programů", "5 000"]]
    },
    {
      id: "cf-table", name: "CF Table (CF-T)", tagline: "Kompaktní stolní řada",
      img: B + "66273d94fc80e5528cca57953278b69a0fcd89e4-2362x1951.jpg?w=1100&fit=max&auto=format",
      segments: ["Šperkařství", "Dental", "Laboratoře"],
      adv: ["Stolní formát 65–140 kg", "Plynulý upgrade na velké CF"],
      desc: "Stolní varianta CF Series ve 4 kompaktních modelech (65–140 kg). Keramické kroužky umožňují velmi jemné lešticí granuláty. Pro provozy bez místa pro samostatné CF.",
      features: [["Kompaktní stolní řešení", "Stejný toroidní pohyb jako velké CF, ale na stole."], ["75 programů + úložiště 5 000", "Plně PLC řízené přes dotykový panel."], ["Obsluha bez specialisty", "Stroj řídí všechny procesní parametry."], ["Plynulý upgrade na velké CF", "Parametry z pilotu fungují i v sériové výrobě."]],
      specs: [["Počet modelů", "4"], ["Objem nádoby", "9 – 18 l"], ["Hmotnost", "65 – 140 kg"], ["Mezerový systém", "keramické kroužky"], ["Napětí", "230 V"], ["Volitelně", "dávkovací čerpadlo, síta"]]
    },
    {
      id: "eco", name: "Eco Series", tagline: "Cenově efektivní omílání",
      img: B + "2986c723a937fce819f4414f53e9ec21c14b1930-2048x3543.jpg?w=1100&fit=max&auto=format",
      segments: ["Šperkařství", "Strojírenství", "Klenotnictví"],
      adv: ["Magnetické leštění bez kontaktu", "Cykly 2–10 min, o 90 % rychleji"],
      desc: "Cenově efektivní řada — Eco-Mini, Eco-Maxi (6 l, 4 procesy: Basic / Magnetic / Wet / Dry) a Eco|18 (18 l). O 90 % kratší doba zpracování než tradiční vibrační systémy.",
      features: [["Magnetické leštění bez kontaktu", "Jedna základní jednotka a tři výměnné procesní nádoby."], ["Šperky, hodinářství, medicína", "Leštění bez deformace citlivých materiálů."], ["Maxi-Dental + Mag 30", "Dental varianta a jednoúčelová magnetická leštička."], ["Velmi krátké cykly 2–10 min", "Vysoká propustnost pro sériové aplikace."]],
      specs: [["Objem nádoby (Maxi)", "6 l"], ["Objem nádoby (Eco|18)", "18 l"], ["Hmotnost (Maxi)", "14,5 kg"], ["Příkon", "0,8 kVA / 230 V"], ["Cyklus", "2 – 10 min"], ["Varianty Maxi", "Basic / Magnetic / Wet / Dry"]]
    },
    {
      id: "maxi-dental", name: "Maxi-Dental", tagline: "Strojní finiš pro dentální laboratoře",
      img: B + "aee7ef44fa808ba01bab0955a3e086c3946ed5d8-3186x3262.jpg?w=1100&fit=max&auto=format",
      segments: ["Dental"],
      adv: ["4 procesy v jednom stroji", "Hygiena medical-grade, tichý provoz"],
      desc: "Varianta Eco-Maxi s procesní nádobou pro mokrý proces, specializovaná pro dentální laboratoře. Až 4 kroky v jednom stroji (čištění, hrubé a jemné broušení, leštění). Kapacita do 15 obrobků/den.",
      features: [["Specializace pro dental", "Recepty vyladěné pro stomatologické nástroje a implantáty."], ["Varianta osvědčeného Eco-Maxi", "Cyklus 2–10 min pro typický dentální nástroj."], ["Hygiena medical-grade", "Nerezové komponenty, snadné čištění."], ["Tichý kompaktní provoz", "Nízké hlukové emise, minimální údržba."]],
      specs: [["Základní jednotka", "Eco-Maxi"], ["Proces", "mokrý"], ["Kroky v 1 stroji", "4"], ["Cyklus", "2 – 10 min"], ["Kapacita", "do 15 ks / den"], ["Nádoba", "mokrý proces"]]
    }
  ];

  /* ---- stav --------------------------------------------------------------- */
  const state = { selId: PRODUCTS[0].id, modal: false, sent: false, sentEmail: "", sentModel: null };

  const app = document.getElementById("app");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
  const current = () => PRODUCTS.find((p) => p.id === state.selId) || PRODUCTS[0];

  /* ---- Supabase klient ---------------------------------------------------- */
  const cfg = window.APP_CONFIG || {};
  const configured =
    cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes("VLOZTE") &&
    cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("VLOZTE");
  let supabase = null;
  if (configured && window.supabase) {
    supabase = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  }

  /* ---- render: hlavní obrazovka ------------------------------------------ */
  function render() {
    const p = current();

    const catalog = PRODUCTS.map((item) => {
      const active = item.id === state.selId;
      return `
      <div class="prod ${active ? "prod--active" : ""}" data-select="${esc(item.id)}">
        ${active ? '<div class="prod__bar"></div>' : ""}
        <div class="prod__name">${esc(item.name)}</div>
        <div class="prod__advs">
          <div class="prod__adv"><span class="mark">+</span><span class="txt">${esc(item.adv[0])}</span></div>
          <div class="prod__adv"><span class="mark">+</span><span class="txt">${esc(item.adv[1])}</span></div>
        </div>
      </div>`;
    }).join("");

    const segments = p.segments.map((s) => `<span class="seg">${esc(s)}</span>`).join("");
    const features = p.features.map((f) => `
      <div class="feat"><div class="feat__dot"></div>
        <div><div class="feat__t">${esc(f[0])}</div><div class="feat__d">${esc(f[1])}</div></div>
      </div>`).join("");
    const specs = p.specs.map((s) => `
      <div class="spec"><span class="spec__k">${esc(s[0])}</span><span class="spec__v">${esc(s[1])}</span></div>`).join("");

    // Provozní režimy — volitelná sekce
    const modes = !p.modes ? "" : `
      <div class="detail__sub">Provozní režimy</div>
      <div class="modes">${p.modes.map((m) => `
        <div class="mode"><div class="mode__t">${esc(m[0])}</div><div class="mode__d">${esc(m[1])}</div></div>`).join("")}
      </div>`;

    // Pro koho je produkt — volitelná sekce
    const audience = !p.audience ? "" : `
      <div class="detail__sub">Pro koho je ${esc(p.name)}</div>
      <div class="aud">${p.audience.map((a) => `
        <div class="aud__card"><div class="aud__t">${esc(a[0])}</div><div class="aud__d">${esc(a[1])}</div></div>`).join("")}
      </div>`;

    // Modely v řadě — volitelná tabulka (vodorovně scrollovatelná)
    const models = !p.models ? "" : `
      <div class="detail__sub">Modely v řadě (${p.models.rows.length})</div>
      <div class="models">
        <table class="models__tbl">
          <thead><tr>${p.models.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
          <tbody>${p.models.rows.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
      <div class="models__hint">Tabulkou lze posouvat do stran →</div>`;

    app.innerHTML = `
    <div class="kiosk">
      <div class="kiosk__body">

        <div class="cat">
          <div class="cat__head">
            <img class="cat__logo" src="https://cdn.sanity.io/images/xgu3crax/production/0d585897f4f9320227dea028279d84fb943d9d33-1336x212.png?w=520&fit=max&auto=format" alt="Advantage-FL">
            <div class="cat__kicker">OTEC · Povrchové úpravy</div>
          </div>
          <div class="cat__label">Produkty</div>
          <div class="cat__list">${catalog}</div>
          <div class="cat__foot">${PRODUCTS.length} produktů</div>
        </div>

        <div class="main">
          <div class="main__top">
            <div class="main__crumb">Řešení / Povrchové úpravy a omílání</div>
            <div class="main__tags"><span class="main__tag">Kiosek</span><span class="main__tag">CZ</span></div>
          </div>
          <div class="main__cols">
            <div class="figure">
              <div class="figure__inner">
                <img class="figure__img" src="${esc(p.img)}" alt="${esc(p.name)}">
                <span class="figure__cap">${esc(p.name)} · OTEC</span>
              </div>
            </div>
            <div class="detail">
              <div class="detail__scroll">
                <div class="detail__segs">${segments}</div>
                <div>
                  <div class="detail__name">${esc(p.name)}</div>
                  <div class="detail__tagline">${esc(p.tagline)}</div>
                </div>
                <p class="detail__desc">${esc(p.desc)}</p>
                <div class="detail__sub">Hlavní vlastnosti</div>
                <div class="feats">${features}</div>
                ${modes}
                ${audience}
                <div class="detail__sub">Technické parametry</div>
                <div class="specs">${specs}</div>
                ${models}
              </div>
              <div class="detail__cta">
                <div class="cta" data-open-modal>
                  <span class="cta__text">Chci prezentaci produktu na e-mail</span>
                  <span class="cta__arrow">→</span>
                </div>
                <div class="detail__hint">Zadejte e-mail — PDF s prezentací dorazí obratem.</div>
              </div>
            </div>
          </div>
        </div>

      </div>
      ${state.modal ? renderModal(p) : ""}
    </div>`;

    bind();
  }

  /* ---- render: modal ------------------------------------------------------ */
  function renderModal(p) {
    if (state.sent) {
      return `
      <div class="overlay" data-close-modal>
        <div class="modal" data-stop>
          <div class="sent">
            <div class="sent__icon">✓</div>
            <div class="sent__title">Prezentace odeslána</div>
            <div class="sent__text">Poptávku prezentace produktu <b>${esc(p.name)}</b>${state.sentModel ? ` (model <b>${esc(state.sentModel)}</b>)` : ""} jsme zaznamenali na <b>${esc(state.sentEmail)}</b>. Prezentaci vám zašleme obratem.</div>
            <div class="sent__done" data-close-modal>Hotovo</div>
          </div>
        </div>
      </div>`;
    }
    return `
    <div class="overlay" data-close-modal>
      <div class="modal" data-stop>
        <div class="modal__head">
          <div>
            <div class="modal__title">Chci prezentaci na e-mail</div>
            <div class="modal__sub">Zašleme vám PDF s technickou prezentací produktu <b>${esc(p.name)}</b> na zadaný e-mail.</div>
          </div>
          <div class="modal__close" data-close-modal>✕</div>
        </div>
        <div class="modal__body">
          <label class="field">
            <span class="field__label field__label--req">E-mail <span class="req">*</span></span>
            <input type="email" id="f-email" placeholder="jan.novak@firma.cz" autocomplete="email">
          </label>
          <div class="row2">
            <label class="field">
              <span class="field__label">Jméno <span class="opt">(nepovinné)</span></span>
              <input type="text" id="f-jmeno" placeholder="Jan Novák" autocomplete="name">
            </label>
            <label class="field">
              <span class="field__label">Telefon <span class="opt">(nepovinné)</span></span>
              <input type="tel" id="f-tel" placeholder="+420 …" autocomplete="tel">
            </label>
          </div>
          <div class="row2">
            <label class="field">
              <span class="field__label">IČO <span class="opt">(nepovinné)</span></span>
              <input type="text" id="f-ico" placeholder="12345678">
            </label>
            ${!p.models ? "<div></div>" : `
            <label class="field">
              <span class="field__label">Konkrétní model <span class="opt">(nepovinné)</span></span>
              <select id="f-model">
                <option value="">Celá řada / nevím</option>
                ${p.models.rows.map((r) => `<option value="${esc(r[0])}">${esc(r[0])}</option>`).join("")}
              </select>
            </label>`}
          </div>
          <div class="gdpr" data-toggle-gdpr>
            <span class="gdpr__box"><span class="check">✓</span></span>
            <span class="gdpr__text">Souhlasím se zpracováním osobních údajů za účelem zaslání prezentace <a href="#" data-stop-link>(GDPR)</a>. <span class="req">*</span></span>
          </div>
          <p class="form-error" id="f-error" style="display:none"></p>
          <button type="button" class="submit" id="f-submit">
            <span class="submit__text">Odeslat prezentaci</span>
            <span class="submit__arrow">→</span>
          </button>
        </div>
      </div>
    </div>`;
  }

  /* ---- event binding ------------------------------------------------------ */
  function bind() {
    app.querySelectorAll("[data-select]").forEach((el) =>
      el.addEventListener("click", () => { state.selId = el.getAttribute("data-select"); render(); }));

    const openBtn = app.querySelector("[data-open-modal]");
    if (openBtn) openBtn.addEventListener("click", () => { state.modal = true; state.sent = false; render(); });

    app.querySelectorAll("[data-close-modal]").forEach((el) =>
      el.addEventListener("click", () => { state.modal = false; render(); }));

    const modalBox = app.querySelector("[data-stop]");
    if (modalBox) modalBox.addEventListener("click", (e) => e.stopPropagation());

    const stopLink = app.querySelector("[data-stop-link]");
    if (stopLink) stopLink.addEventListener("click", (e) => e.preventDefault());

    if (state.modal && !state.sent) bindForm();
  }

  function bindForm() {
    const gdprEl = app.querySelector("[data-toggle-gdpr]");
    const emailEl = app.querySelector("#f-email");
    const submitEl = app.querySelector("#f-submit");
    const errEl = app.querySelector("#f-error");
    let gdpr = false;

    const emailValid = () => /\S+@\S+\.\S+/.test(emailEl.value.trim());
    const refresh = () => submitEl.classList.toggle("is-ready", emailValid() && gdpr);

    gdprEl.addEventListener("click", () => { gdpr = !gdpr; gdprEl.classList.toggle("is-on", gdpr); refresh(); });
    emailEl.addEventListener("input", refresh);

    submitEl.addEventListener("click", async () => {
      errEl.style.display = "none";
      if (!emailValid()) { showErr(errEl, "Zadejte prosím platný e-mail."); return; }
      if (!gdpr) { showErr(errEl, "Pro odeslání je nutný souhlas se zpracováním údajů."); return; }

      submitEl.classList.remove("is-ready");
      submitEl.querySelector(".submit__text").textContent = "Odesílám…";

      const p = current();
      const modelEl = app.querySelector("#f-model");
      const payload = {
        email: emailEl.value.trim(),
        jmeno: (app.querySelector("#f-jmeno").value || "").trim() || null,
        telefon: (app.querySelector("#f-tel").value || "").trim() || null,
        ico: (app.querySelector("#f-ico").value || "").trim() || null,
        gdpr_souhlas: true,
        product_id: p.id,
        product_name: p.name,
        model: (modelEl && modelEl.value) || null
      };

      try {
        await saveRequest(payload);
        state.sent = true;
        state.sentEmail = payload.email;
        state.sentModel = payload.model;
        render();
      } catch (err) {
        console.error(err);
        submitEl.querySelector(".submit__text").textContent = "Odeslat prezentaci";
        refresh();
        showErr(errEl, "Odeslání se nezdařilo. Zkuste to prosím znovu.");
      }
    });
  }

  function showErr(el, msg) { el.textContent = msg; el.style.display = "block"; }

  /* ---- uložení do Supabase ------------------------------------------------ */
  async function saveRequest(payload) {
    if (!supabase) {
      // Supabase zatím není nakonfigurováno — poptávku zalogujeme,
      // aby šel kiosek otestovat i bez připojení.
      console.warn("[Supabase není nakonfigurováno] poptávka:", payload);
      return;
    }
    const { error } = await supabase.from(cfg.TABLE || "presentation_requests").insert(payload);
    if (error) throw error;
  }

  render();
})();
