(function () {
  const SUPPORTED = ['it', 'en', 'fr', 'es', 'de'];

  const DICT = {
    it: {
      nav_today: 'Oggi',
      nav_feed: 'Mangime',
      nav_accounts: 'Conti',
      nav_ai: 'IA & App',
      daily_summary_title: 'Riepilogo Giornaliero',
      kpi_eggs: 'Uova',
      kpi_yield: 'Resa',
      kpi_pantry: 'Dispensa',
      quick_collect_title: 'Raccolta Uova Rapida',
      btn_plus_1_egg: '+1 Uovo',
      btn_plus_6_eggs: '+6 (1 Scat.)',
      btn_plus_10_eggs: '+10 Uova',
      ph_other_qty: 'Altra quantità (es. 24)',
      btn_save: 'Salva',
      cfg_card_title: 'Impostazioni Branco',
      cfg_hens_lbl: 'Numero Galline',
      cfg_grams_lbl: 'Consumo g/gallina/gg',
      cfg_coop_type_lbl: 'Tipo Pollaio',
      cfg_opt_mobile: '🚜 Pollaio Mobile',
      cfg_opt_fixed: '🏠 Pollaio Fisso',
      cfg_min_feed_lbl: 'Avviso scorta minima mangime (kg)',
      cfg_auto_feed_lbl: 'Scarico automatico mangime ogni giorno',
      btn_undo_last: '⏪ Annulla Ultimo',
      btn_restore: '⬆️ Ripristina',
      care_card_title: '🩺 Controlli & Manutenzione Rapida',
      care_btn_shavings: '🪹 Truciolo',
      care_btn_water_feed: '💧 Acqua/Cibo',
      care_btn_pest: '🛡️ Antiparass.',
      ph_care_note: 'Altra nota (es. vitamine, controllo zampe)',
      btn_register: '+ Registra',
      care_empty: 'Nessun controllo registrato',
      hist_collapse_5: '▲ Riduci registro (5)',
      hist_expand_n: '💾 Registro storico ({n})',
      cfg_lang_lbl: 'Lingua app',
      sim_card_title: 'Costo Reale, Proiezioni & Simulatore',
      kpi_proj_30d: 'Stima 30gg',
      sim_banner: '🧪 Simulatore Scenari (non modifica i dati reali)',
      sim_lbl_hens: 'Galline',
      sim_lbl_eggs_day: 'Uova / giorno',
      sim_lbl_kg_price: 'Sacco / € al kg',
      accounts_card_title: 'Conti & Costo Uovo',
      kpi_net_profit: 'Utile Netto',
      kpi_eggs_collected: 'Uova Raccolte',
      kpi_sales_rev: 'Incassi Vendite',
      sale_card_title: 'Registra Vendita Uova',
      ph_sale_qty: 'N° uova vendute (es. 12)',
      ph_sale_eur: 'Incasso totale (€)',
      ph_sale_note: 'Cliente / Note (es. Confezione 12 - Marco)',
      sale_opt_paid: '💶 Vendita Pagata',
      sale_opt_pending: '⏳ Prenotata / Da saldare',
      sale_opt_gift: '🎁 Consumo Casa / Regalo',
      btn_save_move: '+ Salva Movimento',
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
      del_egg_title: 'Elimina raccolta',
      move_title_mobile: 'Pollaio Mobile & Pascolo',
      move_title_fixed: 'Pollaio Fisso & Lettiera',
      move_btn_mobile: '🚜 Spostato Ora',
      move_btn_fixed: '🧹 Pulito Ora',
      move_no_log: 'Nessuno spostamento registrato',
      cfg_cycle_mobile: 'Sposta ogni (giorni)',
      cfg_cycle_fixed: 'Pulisci ogni (giorni)',
      kpi_move_lbl: 'Spostamento',
      pasture_ph_mobile: 'Zona / Note (es. Lato sud frutteto)',
      pasture_ph_fixed: 'Note pulizia (es. Cambio truciolo e nidi)',
      cd_card_title: '⏳ Countdown Cibo & Acqua',
      cd_feed_lbl: '🌾 Mangime',
      cd_water_lbl: '💧 Acqua'
    },
    en: {
      nav_today: 'Today',
      nav_feed: 'Feed',
      nav_accounts: 'Accounts',
      nav_ai: 'AI & App',
      daily_summary_title: 'Daily Summary',
      kpi_eggs: 'Eggs',
      kpi_yield: 'Yield',
      kpi_pantry: 'Pantry',
      quick_collect_title: 'Quick Egg Log',
      btn_plus_1_egg: '+1 Egg',
      btn_plus_6_eggs: '+6 (1 Pack)',
      btn_plus_10_eggs: '+10 Eggs',
      ph_other_qty: 'Other qty (e.g. 24)',
      btn_save: 'Save',
      cfg_card_title: 'Flock Settings',
      cfg_hens_lbl: 'Number of Hens',
      cfg_grams_lbl: 'Feed g/hen/day',
      cfg_coop_type_lbl: 'Coop Type',
      cfg_opt_mobile: '🚜 Mobile Coop',
      cfg_opt_fixed: '🏠 Fixed Coop',
      cfg_min_feed_lbl: 'Low feed alert (kg)',
      cfg_auto_feed_lbl: 'Auto-deduct daily feed',
      btn_undo_last: '⏪ Undo Last',
      btn_restore: '⬆️ Restore',
      care_card_title: '🩺 Quick Checks & Maintenance',
      care_btn_shavings: '🪹 Shavings',
      care_btn_water_feed: '💧 Water/Feed',
      care_btn_pest: '🛡️ Pest check',
      ph_care_note: 'Other note (e.g. vitamins, leg check)',
      btn_register: '+ Log',
      care_empty: 'No checks recorded',
      hist_collapse_5: '▲ Collapse log (5)',
      hist_expand_n: '💾 History log ({n})',
      cfg_lang_lbl: 'App language',
      sim_card_title: 'Real Cost, Projections & Simulator',
      kpi_proj_30d: '30d Est.',
      sim_banner: '🧪 Scenario Simulator (does not change real data)',
      sim_lbl_hens: 'Hens',
      sim_lbl_eggs_day: 'Eggs / day',
      sim_lbl_kg_price: 'Bag / € per kg',
      accounts_card_title: 'Accounts & Egg Cost',
      kpi_net_profit: 'Net Profit',
      kpi_eggs_collected: 'Eggs Collected',
      kpi_sales_rev: 'Sales Revenue',
      sale_card_title: 'Log Egg Sale',
      ph_sale_qty: 'Eggs sold (e.g. 12)',
      ph_sale_eur: 'Total amount (€)',
      ph_sale_note: 'Customer / Notes (e.g. 12-pack - Marco)',
      sale_opt_paid: '💶 Paid Sale',
      sale_opt_pending: '⏳ Reserved / Unpaid',
      sale_opt_gift: '🎁 Home Use / Gift',
      btn_save_move: '+ Save Entry',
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
      del_egg_title: 'Delete record',
      move_title_mobile: 'Mobile Coop & Pasture',
      move_title_fixed: 'Fixed Coop & Litter',
      move_btn_mobile: '🚜 Moved Now',
      move_btn_fixed: '🧹 Cleaned Now',
      move_no_log: 'No move recorded yet',
      cfg_cycle_mobile: 'Move every (days)',
      cfg_cycle_fixed: 'Clean every (days)',
      kpi_move_lbl: 'Coop Move',
      pasture_ph_mobile: 'Zone / Notes (e.g. South orchard side)',
      pasture_ph_fixed: 'Cleaning notes (e.g. Fresh shavings & nests)',
      cd_card_title: '⏳ Feed & Water Countdown',
      cd_feed_lbl: '🌾 Feed',
      cd_water_lbl: '💧 Water'
    },
    fr: {
      nav_today: 'Aujourd'hui',
      nav_feed: 'Aliment',
      nav_accounts: 'Comptes',
      nav_ai: 'IA & App',
      daily_summary_title: 'Résumé du Jour',
      kpi_eggs: 'Œufs',
      kpi_yield: 'Rendement',
      kpi_pantry: 'Réserve',
      quick_collect_title: 'Récolte Rapide',
      btn_plus_1_egg: '+1 Œuf',
      btn_plus_6_eggs: '+6 (1 Boîte)',
      btn_plus_10_eggs: '+10 Œufs',
      ph_other_qty: 'Autre qté (ex. 24)',
      btn_save: 'Enregistrer',
      cfg_card_title: 'Paramètres du Cheptel',
      cfg_hens_lbl: 'Nombre de Poules',
      cfg_grams_lbl: 'Conso g/poule/jour',
      cfg_coop_type_lbl: 'Type de Poulailler',
      cfg_opt_mobile: '🚜 Poulailler Mobile',
      cfg_opt_fixed: '🏠 Poulailler Fixe',
      cfg_min_feed_lbl: 'Alerte stock min aliment (kg)',
      cfg_auto_feed_lbl: 'Déduction auto aliment chaque jour',
      btn_undo_last: '⏪ Annuler Dernier',
      btn_restore: '⬆️ Restaurer',
      care_card_title: '🩺 Contrôles & Entretien Rapide',
      care_btn_shavings: '🪹 Copeaux',
      care_btn_water_feed: '💧 Eau/Aliment',
      care_btn_pest: '🛡️ Antiparasite',
      ph_care_note: 'Autre note (ex. vitamines, pattes)',
      btn_register: '+ Enregistrer',
      care_empty: 'Aucun contrôle enregistré',
      hist_collapse_5: '▲ Réduire journal (5)',
      hist_expand_n: '💾 Journal historique ({n})',
      cfg_lang_lbl: 'Langue app',
      sim_card_title: 'Coût Réel, Projections & Simulateur',
      kpi_proj_30d: 'Est. 30j',
      sim_banner: '🧪 Simulateur Scénarios (ne modifie pas les données)',
      sim_lbl_hens: 'Poules',
      sim_lbl_eggs_day: 'Œufs / jour',
      sim_lbl_kg_price: 'Sac / € par kg',
      accounts_card_title: 'Comptes & Coût Œuf',
      kpi_net_profit: 'Bénéfice Net',
      kpi_eggs_collected: 'Œufs Récoltés',
      kpi_sales_rev: 'Recettes Ventes',
      sale_card_title: 'Enregistrer Vente Œufs',
      ph_sale_qty: 'Œufs vendus (ex. 12)',
      ph_sale_eur: 'Montant total (€)',
      ph_sale_note: 'Client / Notes (ex. Boîte 12 - Marco)',
      sale_opt_paid: '💶 Vente Payée',
      sale_opt_pending: '⏳ Réservée / À régler',
      sale_opt_gift: '🎁 Maison / Don',
      btn_save_move: '+ Enregistrer',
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
      del_egg_title: 'Supprimer la récolte',
      move_title_mobile: 'Poulailler Mobile & Pâturage',
      move_title_fixed: 'Poulailler Fixe & Litière',
      move_btn_mobile: '🚜 Déplacé',
      move_btn_fixed: '🧹 Nettoyé',
      move_no_log: 'Aucun déplacement enregistré',
      cfg_cycle_mobile: 'Déplacer tous les (jours)',
      cfg_cycle_fixed: 'Nettoyer tous les (jours)',
      kpi_move_lbl: 'Déplacement',
      pasture_ph_mobile: 'Zone / Notes (ex. Côté sud verger)',
      pasture_ph_fixed: 'Notes nettoyage (ex. Copeaux et nids)',
      cd_card_title: '⏳ Compte à rebours Eau & Aliment',
      cd_feed_lbl: '🌾 Aliment',
      cd_water_lbl: '💧 Eau'
    },
    es: {
      nav_today: 'Hoy',
      nav_feed: 'Pienso',
      nav_accounts: 'Cuentas',
      nav_ai: 'IA y App',
      daily_summary_title: 'Resumen Diario',
      kpi_eggs: 'Huevos',
      kpi_yield: 'Rendimiento',
      kpi_pantry: 'Despensa',
      quick_collect_title: 'Recogida Rápida',
      btn_plus_1_egg: '+1 Huevo',
      btn_plus_6_eggs: '+6 (1 Caja)',
      btn_plus_10_eggs: '+10 Huevos',
      ph_other_qty: 'Otra cant. (ej. 24)',
      btn_save: 'Guardar',
      cfg_card_title: 'Ajustes del Gallinero',
      cfg_hens_lbl: 'Número de Gallinas',
      cfg_grams_lbl: 'Consumo g/gallina/día',
      cfg_coop_type_lbl: 'Tipo de Gallinero',
      cfg_opt_mobile: '🚜 Gallinero Móvil',
      cfg_opt_fixed: '🏠 Gallinero Fijo',
      cfg_min_feed_lbl: 'Aviso stock mín. pienso (kg)',
      cfg_auto_feed_lbl: 'Descuento diario automático de pienso',
      btn_undo_last: '⏪ Deshacer Último',
      btn_restore: '⬆️ Restaurar',
      care_card_title: '🩺 Revisiones y Mantenimiento',
      care_btn_shavings: '🪹 Viruta',
      care_btn_water_feed: '💧 Agua/Pienso',
      care_btn_pest: '🛡️ Antiparásitos',
      ph_care_note: 'Otra nota (ej. vitaminas, patas)',
      btn_register: '+ Registrar',
      care_empty: 'Sin revisiones registradas',
      hist_collapse_5: '▲ Reducir registro (5)',
      hist_expand_n: '💾 Historial ({n})',
      cfg_lang_lbl: 'Idioma app',
      sim_card_title: 'Coste Real, Proyecciones y Simulador',
      kpi_proj_30d: 'Est. 30d',
      sim_banner: '🧪 Simulador Escenarios (no modifica datos reales)',
      sim_lbl_hens: 'Gallinas',
      sim_lbl_eggs_day: 'Huevos / día',
      sim_lbl_kg_price: 'Saco / € por kg',
      accounts_card_title: 'Cuentas y Coste Huevo',
      kpi_net_profit: 'Beneficio Neto',
      kpi_eggs_collected: 'Huevos Recogidos',
      kpi_sales_rev: 'Ingresos Ventas',
      sale_card_title: 'Registrar Venta Huevos',
      ph_sale_qty: 'Huevos vendidos (ej. 12)',
      ph_sale_eur: 'Importe total (€)',
      ph_sale_note: 'Cliente / Notas (ej. Caja 12 - Marco)',
      sale_opt_paid: '💶 Venta Pagada',
      sale_opt_pending: '⏳ Reservada / Pendiente',
      sale_opt_gift: '🎁 Casa / Regalo',
      btn_save_move: '+ Guardar Movimiento',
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
      del_egg_title: 'Eliminar registro',
      move_title_mobile: 'Gallinero Móvil y Pastoreo',
      move_title_fixed: 'Gallinero Fijo y Cama',
      move_btn_mobile: '🚜 Movido Ahora',
      move_btn_fixed: '🧹 Limpiado Ahora',
      move_no_log: 'Sin desplazamientos registrados',
      cfg_cycle_mobile: 'Mover cada (días)',
      cfg_cycle_fixed: 'Limpiar cada (días)',
      kpi_move_lbl: 'Desplazamiento',
      pasture_ph_mobile: 'Zona / Notas (ej. Lado sur huerto)',
      pasture_ph_fixed: 'Notas limpieza (ej. Viruta y nidos)',
      cd_card_title: '⏳ Cuenta atrás Comida y Agua',
      cd_feed_lbl: '🌾 Pienso',
      cd_water_lbl: '💧 Agua'
    },
    de: {
      nav_today: 'Heute',
      nav_feed: 'Futter',
      nav_accounts: 'Kosten',
      nav_ai: 'KI & App',
      daily_summary_title: 'Tagesübersicht',
      kpi_eggs: 'Eier',
      kpi_yield: 'Leistung',
      kpi_pantry: 'Vorrat',
      quick_collect_title: 'Schnellerfassung',
      btn_plus_1_egg: '+1 Ei',
      btn_plus_6_eggs: '+6 (1 Schachtel)',
      btn_plus_10_eggs: '+10 Eier',
      ph_other_qty: 'Andere Menge (z. B. 24)',
      btn_save: 'Speichern',
      cfg_card_title: 'Herden-Einstellungen',
      cfg_hens_lbl: 'Anzahl Hühner',
      cfg_grams_lbl: 'Verbrauch g/Huhn/Tag',
      cfg_coop_type_lbl: 'Stalltyp',
      cfg_opt_mobile: '🚜 Mobiler Stall',
      cfg_opt_fixed: '🏠 Fester Stall',
      cfg_min_feed_lbl: 'Mindestbestand Futter Warnung (kg)',
      cfg_auto_feed_lbl: 'Täglichen Futterabzug automatisch buchen',
      btn_undo_last: '⏪ Letztes rückgängig',
      btn_restore: '⬆️ Wiederherstellen',
      care_card_title: '🩺 Kontrollen & Schnelle Pflege',
      care_btn_shavings: '🪹 Einstreu',
      care_btn_water_feed: '💧 Wasser/Futter',
      care_btn_pest: '🛡️ Parasiten',
      ph_care_note: 'Notiz (z. B. Vitamine, Beine)',
      btn_register: '+ Speichern',
      care_empty: 'Keine Kontrollen erfasst',
      hist_collapse_5: '▲ Protokoll kürzen (5)',
      hist_expand_n: '💾 Verlauf ({n})',
      cfg_lang_lbl: 'App-Sprache',
      sim_card_title: 'Realkosten, Prognosen & Simulator',
      kpi_proj_30d: '30T Schätz.',
      sim_banner: '🧪 Szenario-Simulator (ändert keine Echtdaten)',
      sim_lbl_hens: 'Hühner',
      sim_lbl_eggs_day: 'Eier / Tag',
      sim_lbl_kg_price: 'Sack / € pro kg',
      accounts_card_title: 'Kosten & Eierpreis',
      kpi_net_profit: 'Nettogewinn',
      kpi_eggs_collected: 'Eier Gesammelt',
      kpi_sales_rev: 'Verkaufserlöse',
      sale_card_title: 'Eierverkauf erfassen',
      ph_sale_qty: 'Verkaufte Eier (z. B. 12)',
      ph_sale_eur: 'Gesamtbetrag (€)',
      ph_sale_note: 'Kunde / Notiz (z. B. 12er - Marco)',
      sale_opt_paid: '💶 Bar / Bezahlt',
      sale_opt_pending: '⏳ Vorgemerkt / Offen',
      sale_opt_gift: '🎁 Eigenbedarf / Geschenk',
      btn_save_move: '+ Buchung speichern',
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
      del_egg_title: 'Eintrag löschen',
      move_title_mobile: 'Mobiler Stall & Weide',
      move_title_fixed: 'Fester Stall & Einstreu',
      move_btn_mobile: '🚜 Jetzt versetzt',
      move_btn_fixed: '🧹 Jetzt gereinigt',
      move_no_log: 'Noch kein Umsetzen erfasst',
      cfg_cycle_mobile: 'Versetzen alle (Tage)',
      cfg_cycle_fixed: 'Reinigen alle (Tage)',
      kpi_move_lbl: 'Umsetzen',
      pasture_ph_mobile: 'Bereich / Notizen (z. B. Obstgarten Süd)',
      pasture_ph_fixed: 'Reinigung (z. B. Späne & Nester)',
      cd_card_title: '⏳ Futter- & Wasser-Countdown',
      cd_feed_lbl: '🌾 Futter',
      cd_water_lbl: '💧 Wasser'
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
    scope.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
  }

  function syncLangSelector() {
    const sel = document.getElementById('coopLangSelect');
    if (sel) sel.value = getCoopLang();
  }

  window.addEventListener('coopmate:langchange', syncLangSelector);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      syncLangSelector();
      applyCoopI18nDom();
    });
  } else {
    syncLangSelector();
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
