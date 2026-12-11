(function () {
  const SUPPORTED = ['it', 'en', 'fr', 'es', 'de'];

  const DICT = {
    it: {
      report_title: '📊 Rapporto Uova ({label})',
      report_sub_days: 'Ultimi {days} gg',
      period_7d: '7 Giorni',
      period_week: 'Settimanale',
      period_month: 'Mensile',
      period_year: 'Annuale',
      kpi_total_eggs: 'Uova Totali',
      kpi_avg_day: 'Media / Giorno',
      kpi_avg_yield: 'Resa Media',
      kpi_est_feed: 'Mangime Stima',
      kpi_feed_cost: 'Costo Mangime',
      kpi_cost_egg: 'Costo / Uovo',
      btn_share_report: '📤 Condividi Report',
      btn_download_csv: '📥 Scarica CSV',
      th_date: 'Data',
      th_eggs: 'Uova',
      th_yield: 'Resa',
      no_eggs_period: 'Nessuna raccolta nel periodo',
      del_egg_title: 'Elimina raccolta'
    },
    en: {
      report_title: '📊 Egg Report ({label})',
      report_sub_days: 'Last {days} days',
      period_7d: '7 Days',
      period_week: 'Weekly',
      period_month: 'Monthly',
      period_year: 'Yearly',
      kpi_total_eggs: 'Total Eggs',
      kpi_avg_day: 'Avg / Day',
      kpi_avg_yield: 'Avg Yield',
      kpi_est_feed: 'Est. Feed',
      kpi_feed_cost: 'Feed Cost',
      kpi_cost_egg: 'Cost / Egg',
      btn_share_report: '📤 Share Report',
      btn_download_csv: '📥 Download CSV',
      th_date: 'Date',
      th_eggs: 'Eggs',
      th_yield: 'Yield',
      no_eggs_period: 'No collections in this period',
      del_egg_title: 'Delete record'
    },
    fr: {
      report_title: '📊 Rapport Œufs ({label})',
      report_sub_days: '{days} derniers jours',
      period_7d: '7 Jours',
      period_week: 'Hebdomadaire',
      period_month: 'Mensuel',
      period_year: 'Annuel',
      kpi_total_eggs: 'Œufs Totaux',
      kpi_avg_day: 'Moy. / Jour',
      kpi_avg_yield: 'Rendement Moy.',
      kpi_est_feed: 'Aliment Est.',
      kpi_feed_cost: 'Coût Aliment',
      kpi_cost_egg: 'Coût / Œuf',
      btn_share_report: '📤 Partager Rapport',
      btn_download_csv: '📥 Télécharger CSV',
      th_date: 'Date',
      th_eggs: 'Œufs',
      th_yield: 'Rendement',
      no_eggs_period: 'Aucune récolte sur cette période',
      del_egg_title: 'Supprimer la récolte'
    },
    es: {
      report_title: '📊 Informe de Huevos ({label})',
      report_sub_days: 'Últimos {days} días',
      period_7d: '7 Días',
      period_week: 'Semanal',
      period_month: 'Mensual',
      period_year: 'Anual',
      kpi_total_eggs: 'Huevos Totales',
      kpi_avg_day: 'Media / Día',
      kpi_avg_yield: 'Rend. Medio',
      kpi_est_feed: 'Pienso Est.',
      kpi_feed_cost: 'Coste Pienso',
      kpi_cost_egg: 'Coste / Huevo',
      btn_share_report: '📤 Compartir Informe',
      btn_download_csv: '📥 Descargar CSV',
      th_date: 'Fecha',
      th_eggs: 'Huevos',
      th_yield: 'Rendimiento',
      no_eggs_period: 'Sin recolecciones en el período',
      del_egg_title: 'Eliminar registro'
    },
    de: {
      report_title: '📊 Eierbericht ({label})',
      report_sub_days: 'Letzte {days} Tage',
      period_7d: '7 Tage',
      period_week: 'Wöchentlich',
      period_month: 'Monatlich',
      period_year: 'Jährlich',
      kpi_total_eggs: 'Eier Gesamt',
      kpi_avg_day: 'Schnitt / Tag',
      kpi_avg_yield: 'Leistung Schnitt',
      kpi_est_feed: 'Futter Schätz.',
      kpi_feed_cost: 'Futterkosten',
      kpi_cost_egg: 'Kosten / Ei',
      btn_share_report: '📤 Bericht teilen',
      btn_download_csv: '📥 CSV laden',
      th_date: 'Datum',
      th_eggs: 'Eier',
      th_yield: 'Leistung',
      no_eggs_period: 'Keine Sammlung im Zeitraum',
      del_egg_title: 'Eintrag löschen'
    }
  };

  function normalizeLang(raw) {
    if (!raw || typeof raw !== 'string') return null;
    const code = raw.toLowerCase().slice(0, 2);
    return SUPPORTED.includes(code) ? code : null;
  }

  function getCoopLang() {
    try {
      const saved = normalizeLang(localStorage.getItem('coopmate_lang'));
      if (saved) return saved;
    } catch (e) {}
    const navLangs = Array.isArray(navigator.languages) ? navigator.languages : [navigator.language];
    for (const l of navLangs) {
      const found = normalizeLang(l);
      if (found) return found;
    }
    return 'it';
  }

  function setCoopLang(lang) {
    const clean = normalizeLang(lang) || 'it';
    try {
      localStorage.setItem('coopmate_lang', clean);
    } catch (e) {}
    if (document && document.documentElement) {
      document.documentElement.setAttribute('lang', clean);
    }
    applyCoopI18nDom();
    window.dispatchEvent(new CustomEvent('coopmate:langchange', { detail: { lang: clean } }));
    return clean;
  }

  function t(key, vars) {
    const lang = getCoopLang();
    const pack = DICT[lang] || DICT.it;
    const fallback = DICT.it;
    let str = Object.prototype.hasOwnProperty.call(pack, key)
      ? pack[key]
      : (Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : key);

    if (vars && typeof vars === 'object') {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return str;
  }

  function applyCoopI18nDom(root) {
    const scope = root || document;
    if (!scope || !scope.querySelectorAll) return;
    scope.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    scope.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyCoopI18nDom());
  } else {
    applyCoopI18nDom();
  }

  window.COOPMATE_I18N = {
    supported: SUPPORTED,
    dict: DICT,
    getLang: getCoopLang,
    setLang: setCoopLang,
    t: t,
    applyDom: applyCoopI18nDom
  };
  window.getCoopLang = getCoopLang;
  window.setCoopLang = setCoopLang;
  window.t = t;
  window.applyCoopI18nDom = applyCoopI18nDom;
})();
