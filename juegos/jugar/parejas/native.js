/* Puente entre el juego y Android (Capacitor).
   Fuera de la app (en un navegador) este archivo no hace nada. */
(function () {
  var Cap = window.Capacitor;
  if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) return;
  var P = Cap.Plugins || {};
  /* Devuelve un complemento nativo por su nombre */
  function plug(name) { return P[name] || (Cap.registerPlugin ? Cap.registerPlugin(name) : null); }
  var NO_ADS = false;
  var IOS = !!(Cap.getPlatform && Cap.getPlatform() === 'ios');

  /* ------------------------------------------------------------
     ANUNCIOS (AdMob)
     Bloques de anuncios reales de Mesa de Parejas en AdMob.
     Para volver a ver anuncios de prueba, pon TESTING en true.
     ------------------------------------------------------------ */
  var ADS = IOS ? {
    /* iPhone/iPad: app iOS «Mesa de Parejas: Refranes» en AdMob (ca-app-pub-8966287408526417~3729365437) */
    TESTING: false,
    interstitial: 'ca-app-pub-8966287408526417/9539086158', // «Entre niveles» (intersticial)
    rewarded: 'ca-app-pub-8966287408526417/9851920659'      // «Pista extra» (bonificado)
  } : {
    TESTING: false,
    interstitial: 'ca-app-pub-8966287408526417/8912151800', // «Entre niveles»
    rewarded: 'ca-app-pub-8966287408526417/2655956917'      // «Pista extra» (bonificado; el antiguo «pista» 6952202878 era intersticial)
  };

  var AdMob = plug('AdMob');
  var adsReady = false;
  /* Consentimiento de anuncios (RGPD): el jugador puede cambiarlo cuando quiera desde Ajustes */
  var consentInfo = null, consentWaiters = [];
  function consentDone() { consentWaiters.forEach(function (f) { f(); }); consentWaiters = []; }

  async function initAds() {
    if (!AdMob) return;
    try {
      await AdMob.initialize({ initializeForTesting: ADS.TESTING });
      // Aviso de consentimiento obligatorio en Europa (se configura en AdMob → Privacidad y mensajes)
      var canAds = true;
      try {
        var info = await AdMob.requestConsentInfo();
        if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') {
          info = (await AdMob.showConsentForm()) || info;
        }
        consentInfo = info;
        if (info && info.canRequestAds === false) canAds = false;
      } catch (e) {}
      /* iPhone: Apple obliga a preguntar antes de usar el identificador de publicidad (si dice que no, salen anuncios no personalizados) */
      if (IOS) {
        try {
          var tr = await AdMob.trackingAuthorizationStatus();
          if (tr && tr.status === 'notDetermined') await AdMob.requestTrackingAuthorization();
        } catch (e) {}
      }
      adsReady = canAds;
      consentDone();
      prepareInterstitial();
      prepareRewarded();
    } catch (e) { adsReady = false; }
  }

  var interReady = false, rewardReady = false;
  async function prepareInterstitial() {
    try { await AdMob.prepareInterstitial({ adId: ADS.interstitial, isTesting: ADS.TESTING, immersiveMode: true }); interReady = true; }
    catch (e) { interReady = false; }
  }
  async function prepareRewarded() {
    try { await AdMob.prepareRewardVideoAd({ adId: ADS.rewarded, isTesting: ADS.TESTING, immersiveMode: true }); rewardReady = true; }
    catch (e) { rewardReady = false; }
  }

  /* El juego llama a window.adBreak (el mismo formato que los anuncios web de Google),
     así no hay que tocar la lógica del juego. */
  window.adBreak = async function (o) {
    o = o || {};
    var done = typeof o.adBreakDone === 'function' ? o.adBreakDone : function () {};
    if (NO_ADS) { if (o.type === 'reward' && o.adViewed) o.adViewed(); done({ breakStatus: 'viewed' }); return; }
    if (!adsReady) { done({ breakStatus: 'notReady' }); return; }

    if (o.type === 'reward') {
      if (!rewardReady) { done({ breakStatus: 'noAdPreloaded' }); prepareRewarded(); return; }
      rewardReady = false; earned = false;
      var closed = waitFor(['onRewardedVideoAdDismissed', 'onRewardedVideoAdFailedToShow']);
      try { await AdMob.showRewardVideoAd(); await closed; } catch (e) {}
      if (earned) { if (o.adViewed) o.adViewed(); done({ breakStatus: 'viewed' }); }
      else { if (o.adDismissed) o.adDismissed(); done({ breakStatus: 'dismissed' }); }
      prepareRewarded();
      return;
    }

    // Anuncio entre niveles
    if (!interReady) { done({ breakStatus: 'noAdPreloaded' }); prepareInterstitial(); return; }
    interReady = false;
    var shut = waitFor(['interstitialAdDismissed', 'interstitialAdFailedToShow']);
    try { await AdMob.showInterstitial(); await shut; } catch (e) {}
    done({ breakStatus: 'viewed' });
    prepareInterstitial();
  };

  /* Espera a que el anuncio se cierre (con un máximo de 90 s por si el aviso no llega) */
  var earned = false;
  if (AdMob && AdMob.addListener) AdMob.addListener('onRewardedVideoAdReward', function () { earned = true; });
  function waitFor(events) {
    return new Promise(function (resolve) {
      var handles = [], t = setTimeout(finish, 90000);
      function finish() { clearTimeout(t); handles.forEach(function (h) { try { h.then ? h.then(function (x) { x.remove(); }) : h.remove(); } catch (e) {} }); resolve(); }
      events.forEach(function (ev) { try { handles.push(AdMob.addListener(ev, finish)); } catch (e) {} });
    });
  }

  /* ------------------------------------------------------------
     VOZ Y COMPARTIR
     ------------------------------------------------------------ */
  window.NATIVE = {
    ios: IOS,
    speak: function (text, lang) {
      var TTS = plug('TextToSpeech');
      if (!TTS) return;
      try { TTS.stop().catch(function () {}); } catch (e) {}
      TTS.speak({ text: text, lang: lang || 'es-ES', rate: 0.9, pitch: 1.0, volume: 1.0, category: 'ambient' })
        .catch(function () {
          // Si el teléfono no tiene esa voz, se intenta con el idioma general
          TTS.speak({ text: text, lang: (lang || 'es').slice(0, 2), rate: 0.9 }).catch(function () {});
        });
    },
    share: function (text) {
      var Share = plug('Share');
      if (Share) Share.share({ text: text }).catch(function () {});
    },

    /* Vibración suave: un toque al acertar, doble al fallar y una más larga al ganar */
    vibrate: function (p) {
      var H = plug('Haptics');
      if (!H) return;
      try {
        if (Array.isArray(p)) H.notification({ type: p.length > 3 ? 'SUCCESS' : 'ERROR' }).catch(function () {});
        else H.impact({ style: 'MEDIUM' }).catch(function () {});
      } catch (e) {}
    },

    /* Aviso diario: una sola notificación al día, a la hora elegida.
       Devuelve false si el jugador no da permiso para notificaciones. */
    notify: async function (o) {
      var LN = plug('LocalNotifications');
      if (!LN) return false;
      var ids = []; for (var k = 1; k <= 12; k++) ids.push({ id: k });
      try { await LN.cancel({ notifications: ids }); } catch (e) {}
      if (!o || !o.on) return true;
      try {
        var perm = await LN.checkPermissions();
        if (perm.display !== 'granted') {
          if (!o.ask) return false;
          perm = await LN.requestPermissions();
          if (perm.display !== 'granted') return false;
        }
        if (o.list && o.list.length) {
          await LN.schedule({ notifications: o.list.slice(0, 10).map(function (it, i) {
            return { id: 2 + i, title: o.title, body: it.body, schedule: { at: new Date(it.at), allowWhileIdle: true }, isExactNotification: false,
              smallIcon: 'ic_stat_mesa', iconColor: '#46318A' };
          }) });
          return true;
        }
        await LN.schedule({ notifications: [{
          id: 1, title: o.title, body: o.body,
          schedule: { on: { hour: o.hour, minute: 0 }, allowWhileIdle: true }, isExactNotification: false,
          smallIcon: 'ic_stat_mesa', iconColor: '#46318A'
        }] });
        return true;
      } catch (e) { return false; }
    },

    /* Widget del refrán del día en la pantalla de inicio */
    widget: function (data) {
      var W = plug('MesaWidget');
      if (!W) return;
      try { W.update({ data: JSON.stringify(data) }).catch(function () {}); } catch (e) {}
    },

    /* Compras: «quitar_anuncios» y «buho_premium» (pago único) y «pistas_15» (consumible) */
    iap: {
      info: async function () {
        var NP = plug('NativePurchases');
        if (!NP) return null;
        try { var s = await NP.isBillingSupported(); if (!s || !s.isBillingSupported) return null; } catch (e) { return null; }
        var prices = {};
        try {
          var r = await NP.getProducts({ productIdentifiers: [SKU, SKU_PREM, SKU_PACK], productType: 'inapp' });
          ((r && r.products) || []).forEach(function (p) { prices[p.identifier || p.productIdentifier] = p.priceString; });
        } catch (e) {}
        var o = await ownedAll(NP);
        return { owned: !!(o && (o.noads || o.prem)), premium: !!(o && o.prem), checked: o !== null,
          price: prices[SKU] || null, pricePrem: prices[SKU_PREM] || null, pricePack: prices[SKU_PACK] || null,
          packs: (o && o.packs) || [] };
      },
      buy: async function (sku) {
        var NP = plug('NativePurchases');
        if (!NP) return false;
        sku = sku || SKU;
        try { await NP.purchaseProduct({ productIdentifier: sku, productType: 'inapp', quantity: 1 }); } catch (e) {}
        var o = await ownedAll(NP);
        return !!o && (sku === SKU_PREM ? o.prem : (o.noads || o.prem));
      },
      /* Bolsa de pistas: devuelve el identificador de la compra si se completó (para no darla dos veces) */
      buyPack: async function () {
        var NP = plug('NativePurchases');
        if (!NP) return null;
        try {
          var t = await NP.purchaseProduct({ productIdentifier: SKU_PACK, productType: 'inapp', quantity: 1, isConsumable: true });
          if (t && (t.transactionId || t.purchaseToken)) return String(t.purchaseToken || t.transactionId);
          return t ? 'p' + Date.now() : null;
        } catch (e) { return null; }
      },
      restore: async function () {
        var NP = plug('NativePurchases');
        if (!NP) return false;
        try { await NP.restorePurchases(); } catch (e) {}
        var o = await ownedAll(NP);
        return !!o && (o.noads || o.prem);
      }
    },
    review: async function () {
      var R = plug('InAppReview');
      if (!R || !R.requestReview) return false;
      try { await R.requestReview(); return true; } catch (e) { return false; }
    },
    /* Google Play Juegos: logros y marcador. Si algo falla, el juego sigue igual. */
    games: (function () {
      var authed = null;
      function G() { return plug('MesaGames'); }
      async function ready() {
        var g = G(); if (!g) return false;
        if (authed) return true;
        try { authed = !!(await g.isAuthenticated()).ok; } catch (e) { authed = false; }
        return authed;
      }
      async function login() {
        var g = G(); if (!g) return false;
        if (await ready()) return true;
        try { authed = !!(await g.signIn()).ok; } catch (e) { authed = false; }
        return authed;
      }
      return {
        ready: ready,
        unlock: function (id) { var g = G(); if (g && authed) g.unlock({ id: id }).catch(function () {}); },
        score: function (id, n) { var g = G(); if (g && authed && n > 0) g.submitScore({ id: id, score: Math.floor(n) }).catch(function () {}); },
        showAch: async function () { if (await login()) { try { await G().showAchievements(); } catch (e) {} } },
        showLb: async function (id) { if (await login()) { try { await G().showLeaderboard({ id: id }); } catch (e) {} } },
        login: login,
        top: async function (id, span, max) { if (!(await ready())) return null; try { return await G().topScores({ id: id, span: span, max: max || 10 }); } catch (e) { return null; } },
        mine: async function (id, span) { if (!(await ready())) return null; try { return await G().myScore({ id: id, span: span }); } catch (e) { return null; } }
      };
    })(),
    adsOff: function (v) { NO_ADS = !!v; },
    privacyRequired: function () {
      return new Promise(function (resolve) {
        var check = function () { resolve(!!(consentInfo && String(consentInfo.privacyOptionsRequirementStatus) === 'REQUIRED')); };
        if (consentInfo || !AdMob) check(); else { consentWaiters.push(check); setTimeout(check, 15000); }
      });
    },
    privacyOptions: async function () {
      if (!AdMob) return;
      try {
        await AdMob.showPrivacyOptionsForm();
        var info = await AdMob.requestConsentInfo();
        consentInfo = info;
        adsReady = !(info && info.canRequestAds === false);
        if (adsReady) { prepareInterstitial(); prepareRewarded(); }
      } catch (e) {}
    }
  };

  var SKU = 'quitar_anuncios', SKU_PREM = 'buho_premium', SKU_PACK = 'pistas_15';
  /* Qué compras tiene el jugador; null si no se pudo comprobar.
     Las compras únicas sin confirmar se confirman aquí (Google las devuelve si no se confirman en 3 días).
     Una bolsa de pistas pagada que no llegó a entregarse (p. ej. se cerró la app) se consume y se devuelve en «packs». */
  async function ownedAll(NP) {
    try {
      var r = await NP.getPurchases({ productType: 'inapp' });
      var o = { noads: false, prem: false, packs: [] };
      ((r && r.purchases) || []).forEach(function (p) {
        var st = String(p.purchaseState), id = p.productIdentifier;
        var ok = IOS ? !p.revocationDate : (st === '1' || st === 'PURCHASED');
        if (!ok) return;
        if (id === SKU_PACK) {
          if (!IOS && p.purchaseToken) { o.packs.push(String(p.purchaseToken)); NP.consumePurchase({ purchaseToken: p.purchaseToken }).catch(function () {}); }
          return;
        }
        if (id === SKU) o.noads = true;
        if (id === SKU_PREM) o.prem = true;
        if ((id === SKU || id === SKU_PREM) && !IOS && p.isAcknowledged === false && p.purchaseToken) NP.acknowledgePurchase({ purchaseToken: p.purchaseToken }).catch(function () {});
      });
      return o;
    } catch (e) { return null; }
  }

  /* El botón «atrás» de Android cierra ventanas abiertas y vuelve a la pantalla de juego */
  var App = plug('App');
  if (App && App.addListener) {
    App.addListener('backButton', function () {
      var open = document.querySelector('.winwrap:not([hidden])');
      if (open && open.id !== 'welcome') { open.hidden = true; if (!open.id) open.remove(); return; }
      var play = document.getElementById('v-jugar');
      if (play && play.hidden && typeof window.tab === 'function') { window.tab('jugar'); return; }
      App.minimizeApp && App.minimizeApp();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAds);
  else initAds();
})();
