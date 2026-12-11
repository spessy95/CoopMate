(function () {
  const SUPPORTED = ['it', 'en', 'fr', 'es', 'de'];

  const DICT = {
    it: {
      report_title: '📊 Rapporto Uova ({label})',
      report_sub_days: 'Ultimi {days} gg',
      period_7d: '7 Giorni',
      period_week: 'Settimanale',
      period_month: 'Mensile',
      period_year: 'Annuale'
    },
    en: {
      report_title: '📊 Egg Report ({label})',
      report_sub_days: 'Last {days} days',
      period_7d: '7 Days',
      period_week: 'Weekly',
      period_month: 'Monthly',
      period_year: 'Yearly'
    },
    fr: {
      report_title: '📊 Rapport Œufs ({label})',
      report_sub_days: '{days} derniers jours',
      period_7d: '7 Jours',
      period_week: 'Hebdomadaire',
      period_month: 'Mensuel',
      period_year: 'Annuel'
    },
    es: {
      report_title: '📊 Informe de Huevos ({label})',
      report_sub_days: 'Últimos {days} días',
      period_7d: '7 Días',
      period_week: 'Semanal',
      period_month: 'Mensual',
      period_year: 'Anual'
    },
    de: {
      report_title: '📊 Eierbericht ({label})',
      report_sub_days: 'Letzte {days} Tage',
      period_7d: '7 Tage',
      period_week: 'Wöchentlich',
      period_month: 'Monatlich',
      period_year: 'Jährlich'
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

  window.COOPMATE_I18N = {
    supported: SUPPORTED,
    dict: DICT,
    getLang: getCoopLang,
    setLang: setCoopLang,
    t: t
  };
  window.getCoopLang = getCoopLang;
  window.setCoopLang = setCoopLang;
  window.t = t;
})();
