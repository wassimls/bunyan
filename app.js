// Bunyan landing page: language switch (ar / fr / en) and the two forms posting to the license server.
// The Arabic texts are the page itself; French and English are below. Text is always set with textContent.
(function () {
  'use strict';
  var SERVER = 'https://bunyan-license.bunyan-cad.workers.dev';

  var T = {
    fr: {
      skip: 'Aller au contenu',
      navFeatures: 'Fonctions',
      navVideo: 'Vidéo',
      navHonest: 'En toute franchise',
      navBuy: 'Tarifs',
      ctaShort: 'Essai gratuit',
      eyebrow: 'Pour architectes et étudiants · Windows · version alpha',
      heroTitle: 'Dessinez le plan. Bunyan sort les façades et les coupes.',
      heroLead: 'Vous dessinez les murs, les portes et les fenêtres. Bunyan 2 construit la maquette 3D et en tire le dossier : plans, façades, coupes et tableaux, en PDF et en DXF.',
      ctaTrial: 'Essayer 30 jours gratuitement',
      ctaVideo: 'Voir la vidéo (46 s)',
      fact1: 'jours gratuits, sans carte bancaire',
      fact2: 'langues : arabe, français, anglais',
      fact3: 'DA par an pour les étudiants',
      altMain: 'Fenêtre de Bunyan 2 : maquette 3D d’une école',
      altElevations: 'Planche de façades sortie de Bunyan 2',
      altSections: 'Planche de coupes avec niveaux et cotes',
      altPlan: 'Planche du plan avec cartouche',
      altKitchen: 'Cuisine en 3D',
      altArches: 'Arcs en 3D',
      featTitle: 'Dessinez une fois, pas une fois par planche',
      featLead: 'Le plan, la maquette et les planches forment un seul projet. Modifiez le plan, puis ressortez le dossier.',
      f1t: 'Un dossier complet',
      f1d: 'Plans à l’échelle, façades et coupes cotées, tableaux des surfaces, des portes et des fenêtres, avec le cartouche de votre bureau.',
      f2t: 'Une seule modification',
      f2d: 'Déplacez une fenêtre sur le plan : la maquette change, et la façade et la coupe suivent quand vous ressortez le dossier.',
      f3t: 'Complète AutoCAD',
      f3d: 'Importez un plan DXF et dessinez dessus, puis exportez plans, façades et coupes en DXF avec leurs calques.',
      f4t: 'Des éléments de chez nous',
      f4d: 'Moucharabiehs à partir de vos motifs, arcs et colonnes, toitures en pente ou terrasses avec acrotère, cuisines le long d’un mur.',
      f5t: 'Visitez avant de construire',
      f5d: 'Parcourez le projet à hauteur d’yeux et changez l’heure et le jour pour voir le soleil et les ombres.',
      f6t: 'Pensé d’abord en arabe',
      f6d: 'Interface complète de droite à gauche, avec le français et l’anglais en un clic.',
      showTitle: 'Tiré d’un seul projet d’essai',
      showLead: 'Une école primaire de 25 classes, réalisée pour tester Bunyan 2. Ces planches sortent du logiciel.',
      capSections: 'Planche de coupes A-301, avec niveaux et cotes.',
      capPlan: 'Planche du plan A-101.',
      capKitchen: 'Cuisine le long d’un mur.',
      capArches: 'Arcs.',
      videoTitle: 'Bunyan 2 en 46 secondes',
      videoLead: 'De la première ligne à la dernière planche. Commentaire en anglais.',
      honestTitle: 'À savoir avant d’essayer',
      honestLead: 'Bunyan 2 est encore en version alpha. Nous préférons vous en donner les limites nous-mêmes.',
      h1: 'Vous pouvez rencontrer des bugs. Gardez une copie de vos projets et commencez par un petit projet.',
      h2: 'Vérifiez chaque planche avant de la remettre. Bunyan sort le dessin, la responsabilité reste celle de l’architecte.',
      h3: 'Le dossier de permis de construire demande votre travail : le plan de situation, par exemple, est à compléter.',
      h4: 'Les fichiers DWG demandent le logiciel gratuit ODA File Converter. Le DXF fonctionne directement.',
      h5: 'Pas encore d’export IFC. Si tout votre travail est en BIM, gardez votre outil actuel.',
      dlTitle: 'Essayez Bunyan 2 sur votre projet',
      dlLead: '30 jours avec toutes les fonctions, sans carte bancaire.',
      dl1: 'Windows 10 ou 11 (64 bits), 8 Go de mémoire au minimum',
      dl2: 'Téléchargement d’environ 210 Mo, 2 Go d’espace libre',
      dl3: 'Après l’essai, le logiciel se bloque jusqu’à l’activation d’une clé ; vos projets restent sur votre ordinateur',
      name: 'Nom',
      email: 'E-mail',
      phone: 'Téléphone (facultatif)',
      privacy: 'Votre nom et votre e-mail sont conservés sur le serveur de licences de Bunyan, uniquement pour vous contacter au sujet du logiciel, et ne sont partagés avec personne.',
      dlButton: 'Obtenir le lien de téléchargement',
      priceTitle: 'Des prix en dinars, affichés pour tous',
      priceLead: 'Toutes les formules ont les mêmes fonctions. Seuls changent l’usage et le nombre d’ordinateurs.',
      perYear: 'DA / an',
      pTag: 'Pour la plupart des architectes',
      choose: 'Choisir cette formule',
      pStudentn: 'Étudiant',
      pStudentw: 'Étudiants en architecture et en design, avec la carte d’étudiant',
      pS1: 'Un ordinateur',
      pS2: 'Usage pour les études',
      pSolon: 'Architecte indépendant',
      pSolow: 'Pour qui travaille seul ou débute',
      pI1: 'Un ordinateur, licence transférable',
      pI2: 'Usage professionnel',
      pI3: 'Ou 12 000 DA une seule fois pour la version 2, sans renouvellement',
      pOfficen: 'Bureau',
      pOfficew: 'Pour les petits bureaux d’études',
      pO1: 'Trois ordinateurs',
      pO2: 'Usage professionnel',
      buyTitle: 'Commander une licence ou poser une question',
      buyLead: 'Envoyez votre demande : nous vous écrivons pour convenir du paiement, puis nous vous envoyons la clé d’activation.',
      buy1: 'Vous parlez directement aux développeurs',
      buy2: 'La clé transforme votre version d’essai en version complète, sans réinstaller',
      buy3: 'Essayez d’abord, ne payez que si cela vous sert',
      kindBuy: 'Acheter une licence',
      kindContact: 'Question ou suggestion',
      plan: 'Formule',
      oStudent: 'Étudiant : 1 900 DA par an',
      oSolo: 'Indépendant : 4 900 DA par an',
      oOnce: 'Indépendant : 12 000 DA une seule fois',
      oOffice: 'Bureau, 3 ordinateurs : 12 900 DA par an',
      message: 'Votre message (facultatif pour un achat)',
      send: 'Envoyer',
      devs: 'Abdelmoumen Deghbouche · Wassim Laouissi',
      credits: 'Bunyan 2 utilise des composants libres de 3D New Era AI (licence MIT ou Apache 2.0), des modèles Poly Haven et des matériaux ambientCG (CC0).',
      old: 'Vous utilisez Bunyan 7.5 ? Il est basé sur Sweet Home 3D d’eTeks et distribué sous licence GPL ; son code source est disponible sur demande. Ses guides :',
      sending: 'Envoi…',
      required: 'Indiquez votre nom et une adresse e-mail valide.',
      requiredMsg: 'Indiquez votre nom, une adresse e-mail valide et votre message.',
      rate: 'Trop de demandes depuis cette connexion. Réessayez dans une heure.',
      network: 'Le serveur ne répond pas. Vérifiez votre connexion et réessayez.',
      ready: 'Merci ! Votre lien de téléchargement est valable 24 heures.',
      noRelease: 'Merci, vous êtes inscrit. Nous préparons l’installateur de Bunyan 2 et vous enverrons le lien par e-mail.',
      download: 'Télécharger Bunyan %v (%s Mo)',
      sent: 'Merci, votre message est envoyé. Nous vous répondons par e-mail.',
      title: 'Bunyan 2 · Du plan aux façades et aux coupes'
    },
    en: {
      skip: 'Skip to content',
      navFeatures: 'Features',
      navVideo: 'Video',
      navHonest: 'Honestly',
      navBuy: 'Pricing',
      ctaShort: 'Free trial',
      eyebrow: 'For architects and students · Windows · alpha version',
      heroTitle: 'Draw the plan. Bunyan produces the elevations and sections.',
      heroLead: 'You draw the walls, doors and windows. Bunyan 2 builds the 3D model and takes the drawing set from it: plans, elevations, sections and schedules, in PDF and DXF.',
      ctaTrial: 'Try it free for 30 days',
      ctaVideo: 'Watch the video (46 s)',
      fact1: 'days free, no credit card',
      fact2: 'languages: Arabic, French, English',
      fact3: 'DZD a year for students',
      altMain: 'Bunyan 2 window: 3D model of a school',
      altElevations: 'Elevation sheet produced by Bunyan 2',
      altSections: 'Section sheet with levels and dimensions',
      altPlan: 'Plan sheet with title block',
      altKitchen: 'Kitchen in 3D',
      altArches: 'Arches in 3D',
      featTitle: 'Draw once, not once per sheet',
      featLead: 'The plan, the model and the sheets are one project. Change the plan, then produce the set again.',
      f1t: 'A complete drawing set',
      f1d: 'Plans to scale, dimensioned elevations and sections, schedules of areas, doors and windows, with your office’s title block.',
      f2t: 'Change it in one place',
      f2d: 'Move a window on the plan and the model changes. The elevation and section follow when you produce the set.',
      f3t: 'Works alongside AutoCAD',
      f3d: 'Import a DXF plan and draw over it, then export plans, elevations and sections to DXF with their layers.',
      f4t: 'Elements for our architecture',
      f4d: 'Mashrabiyas from your own patterns, arches and columns, pitched roofs or flat roofs with a parapet, kitchens along a wall.',
      f5t: 'Visit before you build',
      f5d: 'Walk through the project at eye level, and change the hour and day to see sun and shade.',
      f6t: 'Arabic from the start',
      f6d: 'A full right-to-left interface, with French and English one click away.',
      showTitle: 'From a single test project',
      showLead: 'A 25-classroom primary school we made to test Bunyan 2. These sheets came out of the program.',
      capSections: 'Section sheet A-301, with levels and dimensions.',
      capPlan: 'Plan sheet A-101.',
      capKitchen: 'A kitchen along a wall.',
      capArches: 'Arches.',
      videoTitle: 'Bunyan 2 in 46 seconds',
      videoLead: 'From the first line to the final sheet.',
      honestTitle: 'What to know before you try it',
      honestLead: 'Bunyan 2 is still an alpha version. We would rather tell you its limits ourselves.',
      h1: 'You may run into bugs. Keep a backup of your projects and start with a small one.',
      h2: 'Check every sheet before you hand it over. Bunyan produces the drawing; the responsibility stays with the architect.',
      h3: 'A building permit file needs your input: the location plan, for example, is yours to complete.',
      h4: 'DWG files need the free ODA File Converter. DXF works directly.',
      h5: 'There is no IFC export yet. If all your work is BIM, keep your current tool.',
      dlTitle: 'Try Bunyan 2 on your own project',
      dlLead: '30 days with every feature, no credit card.',
      dl1: 'Windows 10 or 11 (64-bit), at least 8 GB of memory',
      dl2: 'About 210 MB to download, 2 GB of free space',
      dl3: 'After the trial, the program locks until a key is activated; your projects stay on your computer',
      name: 'Name',
      email: 'Email',
      phone: 'Phone (optional)',
      privacy: 'Your name and email are kept on the Bunyan license server, only to contact you about the program, and are shared with no one.',
      dlButton: 'Get the download link',
      priceTitle: 'Prices in dinars, shown to everyone',
      priceLead: 'Every plan has the same features. Only the use and the number of computers change.',
      perYear: 'DZD / year',
      pTag: 'For most architects',
      choose: 'Choose this plan',
      pStudentn: 'Student',
      pStudentw: 'Architecture and design students, with a student card',
      pS1: 'One computer',
      pS2: 'For your studies',
      pSolon: 'Independent architect',
      pSolow: 'For those working alone or starting out',
      pI1: 'One computer, transferable license',
      pI2: 'Professional use',
      pI3: 'Or 12,000 DZD once for version 2, no renewal',
      pOfficen: 'Office',
      pOfficew: 'For small design offices',
      pO1: 'Three computers',
      pO2: 'Professional use',
      buyTitle: 'Order a license or ask a question',
      buyLead: 'Send your request: we write back to agree on payment, then send you the activation key.',
      buy1: 'You deal directly with the developers',
      buy2: 'The key turns your trial into the full version, no reinstall',
      buy3: 'Try it first, and pay only if it helps you',
      kindBuy: 'Buy a license',
      kindContact: 'Question or suggestion',
      plan: 'Plan',
      oStudent: 'Student: 1,900 DZD a year',
      oSolo: 'Independent: 4,900 DZD a year',
      oOnce: 'Independent: 12,000 DZD once',
      oOffice: 'Office, 3 computers: 12,900 DZD a year',
      message: 'Your message (optional when buying)',
      send: 'Send',
      devs: 'Abdelmoumen Deghbouche · Wassim Laouissi',
      credits: 'Bunyan 2 uses open source components from 3D New Era AI (MIT or Apache 2.0 license), Poly Haven models and ambientCG materials (CC0).',
      old: 'Using Bunyan 7.5? It is based on Sweet Home 3D by eTeks and distributed under the GPL; its source code is available on request. Its guides:',
      sending: 'Sending…',
      required: 'Enter your name and a valid email address.',
      requiredMsg: 'Enter your name, a valid email address and your message.',
      rate: 'Too many requests from this connection. Try again in an hour.',
      network: 'The server does not answer. Check your connection and try again.',
      ready: 'Thank you! Your download link is valid for 24 hours.',
      noRelease: 'Thank you, you are on the list. We are preparing the Bunyan 2 installer and will email you the link.',
      download: 'Download Bunyan %v (%s MB)',
      sent: 'Thank you, your message is sent. We answer by email.',
      title: 'Bunyan 2 · From plan to elevations and sections'
    },
    ar: {
      sending: 'جارٍ الإرسال…', required: 'اكتب اسمك وبريدًا إلكترونيًا صحيحًا.', requiredMsg: 'اكتب اسمك وبريدًا إلكترونيًا صحيحًا ورسالتك.',
      rate: 'طلبات كثيرة من هذا الاتصال. أعد المحاولة بعد ساعة.', network: 'الخادم لا يجيب. تحقّق من اتصالك وأعد المحاولة.',
      ready: 'شكرًا! رابط التحميل صالح لمدة 24 ساعة.', noRelease: 'شكرًا، تم تسجيلك. نجهّز مثبّت بُنيان 2، وسنرسل لك الرابط عبر البريد الإلكتروني.',
      download: 'حمّل بُنيان %v (%s ميغابايت)', sent: 'شكرًا، وصلت رسالتك. سنجيبك عبر البريد الإلكتروني.',
      altMain: 'نافذة بُنيان 2: نموذج ثلاثي الأبعاد لمدرسة', altElevations: 'لوحة واجهات خرجت من بُنيان 2',
      altSections: 'لوحة مقاطع بالمناسيب والأبعاد', altPlan: 'لوحة المخطط مع الإطار',
      altKitchen: 'مطبخ ثلاثي الأبعاد', altArches: 'أقواس ثلاثية الأبعاد'
    }
  };

  // The Arabic texts of the page, read once
  var nodes = document.querySelectorAll('[data-i18n]');
  Array.prototype.forEach.call(nodes, function (node) {
    T.ar[node.getAttribute('data-i18n')] = node.textContent;
  });
  T.ar.title = document.title;
  var lang = 'ar';

  function t(key) {
    return (T[lang] && T[lang][key]) || T.ar[key] || T.en[key] || '';
  }

  function setLanguage(next) {
    lang = T[next] ? next : 'ar';
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('title');
    Array.prototype.forEach.call(nodes, function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-alt]'), function (node) {
      node.alt = t(node.getAttribute('data-i18n-alt'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang-src]'), function (node) {
      node.src = node.getAttribute('data-lang-src').replace('{lang}', lang);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === lang));
    });
    var link = document.querySelector('.download-link');
    if (link.dataset.version) {
      link.textContent = downloadLabel(link.dataset.version, link.dataset.size);
    }
    // The Arabic version of the video has Arabic captions, the other one has none
    var video = document.getElementById('demo');
    var source = 'media/bunyan2-' + (lang === 'ar' ? 'ar' : 'en') + '.mp4';
    if (video.getAttribute('src') !== source) { video.src = source; }
    try { localStorage.setItem('bunyan-lang', lang); } catch (e) { /* private mode */ }
  }

  function downloadLabel(version, size) {
    return t('download').replace('%v', version).replace('%s', Math.round(Number(size) / 1048576));
  }

  function initialLanguage() {
    var asked = /[?&]lang=(ar|fr|en)\b/.exec(location.search);
    if (asked) { return asked[1]; }
    try {
      var saved = localStorage.getItem('bunyan-lang');
      if (T[saved]) { return saved; }
    } catch (e) { /* private mode */ }
    var languages = navigator.languages || [navigator.language || 'ar'];
    for (var i = 0; i < languages.length; i++) {
      var code = String(languages[i]).slice(0, 2).toLowerCase();
      if (T[code]) { return code; }
    }
    return 'ar';
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (button) {
    button.addEventListener('click', function () { setLanguage(button.getAttribute('data-lang')); });
  });
  setLanguage(initialLanguage());

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function send(form, path, body, done) {
    var status = form.querySelector('.status');
    var button = form.querySelector('button[type=submit]');
    status.className = 'status';
    status.textContent = t('sending');
    button.disabled = true;
    body.lang = lang;
    body.website = form.elements.website.value;
    fetch(SERVER + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (response) {
        return response.json().then(function (answer) { return { status: response.status, answer: answer }; });
      })
      .then(function (result) {
        button.disabled = false;
        if (result.status === 429) {
          fail(status, 'rate');
        } else if (!result.answer.ok) {
          fail(status, path === '/v1/contact' ? 'requiredMsg' : 'required');
        } else {
          done(result.answer, status);
        }
      })
      .catch(function () {
        button.disabled = false;
        fail(status, 'network');
      });
  }

  function fail(status, key) {
    status.className = 'status error';
    status.textContent = t(key);
  }

  document.getElementById('signup').addEventListener('submit', function (event) {
    event.preventDefault();
    var form = event.target;
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    if (!name || !EMAIL.test(email)) {
      fail(form.querySelector('.status'), 'required');
      return;
    }
    send(form, '/v1/signup', { name: name, email: email, phone: form.elements.phone.value.trim(), product: 'bunyan2' }, function (answer, status) {
      status.className = 'status ok';
      var link = form.querySelector('.download-link');
      // The server may still hold the 7.5 installer: this page only offers Bunyan 2
      if (answer.download && /^2\./.test(answer.version)) {
        status.textContent = t('ready');
        link.href = SERVER + answer.download;
        link.dataset.version = answer.version;
        link.dataset.size = answer.size;
        link.textContent = downloadLabel(answer.version, answer.size);
        link.hidden = false;
        link.focus();
      } else {
        status.textContent = t('noRelease');
      }
    });
  });

  // Pricing buttons choose their plan in the order form; the plan only shows when buying
  var PLANS = { pStudent: 'Student 1900 DZD/year', pSolo: 'Independent 4900 DZD/year',
    pOnce: 'Independent 12000 DZD once', pOffice: 'Office 3 PC 12900 DZD/year' };
  var contact = document.getElementById('contact');

  function kindOf() { return contact.querySelector('input[name=kind]:checked').value; }

  function showPlan() { contact.querySelector('.buy-only').hidden = kindOf() !== 'buy'; }

  Array.prototype.forEach.call(contact.querySelectorAll('input[name=kind]'), function (radio) {
    radio.addEventListener('change', showPlan);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-plan]'), function (button) {
    button.addEventListener('click', function () {
      contact.querySelector('input[value=buy]').checked = true;
      contact.elements.plan.value = button.getAttribute('data-plan');
      showPlan();
    });
  });

  contact.addEventListener('submit', function (event) {
    event.preventDefault();
    var form = event.target;
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    var kind = kindOf();
    if (!name || !EMAIL.test(email) || (kind !== 'buy' && !message)) {
      fail(form.querySelector('.status'), kind === 'buy' ? 'required' : 'requiredMsg');
      return;
    }
    if (kind === 'buy') {
      message = ('[Bunyan 2: ' + PLANS[form.elements.plan.value] + '] ' + message).trim();
    }
    send(form, '/v1/contact', { kind: kind, name: name, email: email, phone: form.elements.phone.value.trim(), message: message },
      function (answer, status) {
        status.className = 'status ok';
        status.textContent = t('sent');
        form.elements.message.value = '';
      });
  });
}());
