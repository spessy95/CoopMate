(function(){
  const COOP_PHRASES = {
    it: {
      eggs_missing_tot: '{rem} mancanti ({tot} tot)',
      eggs_break_even: '0 (Pareggio!)',
      non_sold_summary: 'Totale non vendute / usate in casa: {tot} uova ({gifted} regalate · {self} autoconsumo). Vendite e spese restano gestite nelle sezioni dedicate dell\'app.',
      quick_summary_line: 'Galline impostate: {hens} · Uova non vendute: {tot} ({gifted} regalate, {self} autoconsumo) · Memoria locale attiva ({keys} chiavi salvate).',
      toast_hens_set: '🐔 Galline impostate a {n}',
      auto_eggs_ph: 'Auto: {n} uova',
      st_expense: '🔴 Spesa',
      st_collect: '⏳ Incassa',
      st_gift: '🎁 Casa/Regalo',
      st_paid: '🟢 Pagata',
      default_feed_name: 'Mangime ovaiolo',
      default_gift_note: 'Consumo casa',
      default_sale_note: 'Vendita uova'
    },
    en: {
      eggs_missing_tot: '{rem} remaining ({tot} total)',
      eggs_break_even: '0 (Break-even!)',
      non_sold_summary: 'Total unsold / home-used: {tot} eggs ({gifted} gifted · {self} home use). Sales and expenses remain managed in their dedicated app sections.',
      quick_summary_line: 'Hens set: {hens} · Unsold eggs: {tot} ({gifted} gifted, {self} home use) · Local storage active ({keys} keys saved).',
      toast_hens_set: '🐔 Hens set to {n}',
      auto_eggs_ph: 'Auto: {n} eggs',
      st_expense: '🔴 Expense',
      st_collect: '⏳ Collect',
      st_gift: '🎁 Home/Gift',
      st_paid: '🟢 Paid',
      default_feed_name: 'Layer feed',
      default_gift_note: 'Home use',
      default_sale_note: 'Egg sale'
    },
    fr: {
      eggs_missing_tot: '{rem} restants ({tot} total)',
      eggs_break_even: '0 (Équilibre !)',
      non_sold_summary: 'Total non vendus / conso. maison : {tot} œufs ({gifted} offerts · {self} conso. maison). Ventes et dépenses restent gérées dans leurs sections dédiées.',
      quick_summary_line: 'Poules réglées : {hens} · Œufs non vendus : {tot} ({gifted} offerts, {self} conso. maison) · Stockage local actif ({keys} clés enregistrées).',
      toast_hens_set: '🐔 Poules réglées sur {n}',
      auto_eggs_ph: 'Auto : {n} œufs',
      st_expense: '🔴 Dépense',
      st_collect: '⏳ Encaisser',
      st_gift: '🎁 Maison/Don',
      st_paid: '🟢 Payée',
      default_feed_name: 'Aliment pondeuse',
      default_gift_note: 'Conso. maison',
      default_sale_note: 'Vente d\'œufs'
    },
    es: {
      eggs_missing_tot: '{rem} pendientes ({tot} total)',
      eggs_break_even: '0 (¡Equilibrio!)',
      non_sold_summary: 'Total no vendidos / uso en casa: {tot} huevos ({gifted} regalados · {self} autoconsumo). Ventas y gastos siguen en sus secciones dedicadas.',
      quick_summary_line: 'Gallinas configuradas: {hens} · Huevos no vendidos: {tot} ({gifted} regalados, {self} autoconsumo) · Almacenamiento local activo ({keys} claves guardadas).',
      toast_hens_set: '🐔 Gallinas configuradas en {n}',
      auto_eggs_ph: 'Auto: {n} huevos',
      st_expense: '🔴 Gasto',
      st_collect: '⏳ Cobrar',
      st_gift: '🎁 Casa/Regalo',
      st_paid: '🟢 Pagada',
      default_feed_name: 'Pienso ponedoras',
      default_gift_note: 'Consumo casa',
      default_sale_note: 'Venta huevos'
    },
    de: {
      eggs_missing_tot: '{rem} fehlen ({tot} gesamt)',
      eggs_break_even: '0 (Kostendeckung!)',
      non_sold_summary: 'Nicht verkauft / Eigenverbrauch: {tot} Eier ({gifted} verschenkt · {self} Eigenverbrauch). Verkäufe und Ausgaben bleiben in ihren Bereichen.',
      quick_summary_line: 'Hühner eingestellt: {hens} · Nicht verkaufte Eier: {tot} ({gifted} verschenkt, {self} Eigenverbrauch) · Lokaler Speicher aktiv ({keys} Schlüssel gespeichert).',
      toast_hens_set: '🐔 Hühner auf {n} gesetzt',
      auto_eggs_ph: 'Auto: {n} Eier',
      st_expense: '🔴 Ausgabe',
      st_collect: '⏳ Einziehen',
      st_gift: '🎁 Haushalt/Geschenk',
      st_paid: '🟢 Bezahlt',
      default_feed_name: 'Legefutter',
      default_gift_note: 'Eigenverbrauch',
      default_sale_note: 'Eierverkauf'
    }
  };

  window.coopPhrase = function(key, vars, fallback){
    const lang = (typeof getCoopLang === 'function') ? getCoopLang() : 'it';
    const dict = COOP_PHRASES[lang] || COOP_PHRASES.it;
    let str = (dict && dict[key]) || (COOP_PHRASES.it && COOP_PHRASES.it[key]) || fallback || key;
    if(vars && typeof vars === 'object'){
      Object.keys(vars).forEach((k) => {
        str = str.replaceAll('{' + k + '}', String(vars[k]));
      });
    }
    return str;
  };
})();
