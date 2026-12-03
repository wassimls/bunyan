// Bunyan landing page: language switch (ar / fr / en) and the two forms posting to the license server.
// The Arabic texts are the page itself; French and English are below. Text is always set with textContent.
(function () {
  'use strict';
  var SERVER = 'https://bunyan-license.bunyan-cad.workers.dev';

  var T = {
    fr: {
      skip: 'Aller au contenu', navFeatures: 'Fonctions', navVideo: 'Vidéo', navGuides: 'Guides', navBuy: 'Acheter',
      ctaShort: 'Essai gratuit', eyebrow: 'Logiciel de conception architecturale · Windows',
      heroTitle: 'Concevez dans votre langue, du plan au métré.',
      heroLead: 'Bunyan réunit le plan précis, la 3D, les coupes et le calcul des quantités et des coûts dans un seul logiciel, en arabe, en français et en anglais.',
      ctaTrial: 'Télécharger l’essai · 45 jours gratuits', ctaVideo: 'Voir la démo (4 min)',
      fact1: 'jours d’essai complet', fact2: 'langues : arabe, français, anglais', fact3: 'nouvelles commandes dans Bunyan',
      altMain: 'Fenêtre principale de Bunyan : plan d’une maison et vue 3D', altSection: 'Coupe 3D d’une maison dans Bunyan',
      featTitle: 'Tout votre projet, dans une seule fenêtre',
      featLead: 'Construit sur Sweet Home 3D 7.5, éprouvé, avec de nouveaux outils pensés pour le travail des architectes, ingénieurs et entrepreneurs.',
      f1t: 'Interface arabe complète', f1d: 'Menus, panneau de propriétés et rapports de droite à gauche, avec le français et l’anglais en un clic.',
      f2t: 'La précision d’un logiciel de CAO', f2d: 'Tapez la longueur d’un mur en mètres, bloquez l’angle avec F8, dessinez arcs, cercles et poteaux depuis la barre CAO.',
      f3t: 'Coupes vivantes en 3D', f3d: 'Tracez une ligne de coupe en deux clics et le bâtiment est coupé aussitôt. Exportez coupes et façades en DXF.',
      f4t: 'Quantités et coûts', f4d: 'Rapport de projet : mobilier avec prix et TVA, devis estimatif, surfaces, portes et fenêtres, prédimensionnement de la structure. Export PDF ou CSV.',
      f5t: 'Échange avec AutoCAD et le BIM', f5d: 'Import et export DXF et DWG, export IFC pour les logiciels BIM, OBJ et Blender pour le rendu.',
      f6t: 'Le vrai terrain', f6d: 'Importez les bâtiments du quartier depuis OpenStreetMap et détectez les limites des parcelles sur une photo aérienne ou un plan de géomètre.',
      altReport: 'Rapport de projet de Bunyan avec quantités et coûts', capReport: 'Rapport de projet : chaque cellule est modifiable.',
      altOsm: 'Quartier importé d’OpenStreetMap en 3D', capOsm: 'Un quartier importé d’OpenStreetMap.',
      altVisit: 'Visite virtuelle d’un séjour', capVisit: 'La visite virtuelle, à hauteur d’yeux.',
      videoTitle: 'Bunyan en action',
      videoLead: 'Quatre minutes avec un vrai utilisateur : murs, mobilier, 3D, coupes et métré. Commentaire en arabe.',
      dlTitle: 'Essayez Bunyan gratuitement pendant 45 jours',
      dlLead: 'Toutes les fonctions, sans carte bancaire. Indiquez votre nom et votre e-mail : le lien de téléchargement apparaît aussitôt.',
      dl1: 'Windows 10 ou 11 (64 bits), environ 95 Mo', dl2: 'Au premier lancement, choisissez « Commencer l’essai gratuit »',
      dl3: 'À la fin de l’essai, le logiciel se bloque jusqu’à l’activation d’une clé ; vos projets restent sur votre ordinateur',
      dl4: 'Les mises à jour arrivent depuis le logiciel',
      name: 'Nom', email: 'E-mail', phone: 'Téléphone (facultatif)',
      privacy: 'Votre nom et votre e-mail sont conservés sur le serveur de licences de Bunyan, uniquement pour vous contacter au sujet du logiciel, et ne sont partagés avec personne.',
      dlButton: 'Obtenir le lien de téléchargement',
      guidesTitle: 'Guides de l’utilisateur',
      guidesLead: 'Visite de l’interface, un tutoriel de A à Z, toutes les commandes menu par menu et les nouveautés de Bunyan. 15 pages avec les vraies images du logiciel.',
      buyTitle: 'Acheter une licence ou poser une question',
      buyLead: 'Indiquez le nombre d’ordinateurs et votre usage (bureau d’études, entreprise, étudiant, particulier) : nous vous envoyons l’offre et la clé d’activation. Une licence s’active sur un ordinateur et peut être transférée sur un autre.',
      buy1: 'Paiement et activation directement avec les développeurs', buy2: 'La clé transforme votre version d’essai en version complète, sans réinstaller',
      kindBuy: 'Acheter une licence', kindContact: 'Question ou suggestion', computers: 'Nombre d’ordinateurs', message: 'Votre message', send: 'Envoyer',
      devs: 'Abdelmoumen Deghbouche · Wassim Laouissi',
      gpl: 'Bunyan est basé sur Sweet Home 3D 7.5 d’eTeks (Emmanuel Puybaret) et distribué sous licence GPL. Le code source est disponible sur demande pour toute personne qui reçoit le logiciel.',
      sending: 'Envoi…', required: 'Indiquez votre nom et une adresse e-mail valide.', requiredMsg: 'Indiquez votre nom, une adresse e-mail valide et votre message.',
      rate: 'Trop de demandes depuis cette connexion. Réessayez dans une heure.', network: 'Le serveur ne répond pas. Vérifiez votre connexion et réessayez.',
      ready: 'Merci ! Votre lien de téléchargement est valable 24 heures.', noRelease: 'Merci ! Le téléchargement n’est pas encore disponible : nous vous écrirons.',
      download: 'Télécharger Bunyan %v (%s Mo)', sent: 'Merci, votre message est envoyé. Nous vous répondons par e-mail.',
      title: 'Bunyan · Conception architecturale dans votre langue'
    },
    en: {
      skip: 'Skip to content', navFeatures: 'Features', navVideo: 'Video', navGuides: 'Guides', navBuy: 'Buy',
      ctaShort: 'Free trial', eyebrow: 'Architectural design software · Windows',
      heroTitle: 'Design in your language, from plan to quantities.',
      heroLead: 'Bunyan brings precise plans, 3D, sections and quantity and cost estimates together in one program, in Arabic, French and English.',
      ctaTrial: 'Download the trial · 45 days free', ctaVideo: 'Watch the demo (4 min)',
      fact1: 'days of full trial', fact2: 'languages: Arabic, French, English', fact3: 'new commands in Bunyan',
      altMain: 'Bunyan main window: plan of a house and 3D view', altSection: '3D section of a house in Bunyan',
      featTitle: 'Your whole project, in one window',
      featLead: 'Built on the proven Sweet Home 3D 7.5, with new tools designed for the way architects, engineers and contractors work.',
      f1t: 'Full Arabic interface', f1d: 'Menus, properties panel and reports read right to left, with French and English one click away.',
      f2t: 'CAD precision', f2d: 'Type a wall length in meters, lock the angle with F8, draw arcs, circles and columns from the CAD toolbar.',
      f3t: 'Live 3D sections', f3d: 'Draw a section line with two clicks and the building is cut at once. Export sections and elevations to DXF.',
      f4t: 'Quantities and costs', f4d: 'Project report: furniture with prices and VAT, cost estimate, areas, doors and windows, preliminary structure sizing. Export to PDF or CSV.',
      f5t: 'Works with AutoCAD and BIM', f5d: 'DXF and DWG import and export, IFC export for BIM software, OBJ and Blender for rendering.',
      f6t: 'The real site', f6d: 'Import the buildings of the neighborhood from OpenStreetMap and detect plot boundaries on an aerial photo or a survey plan.',
      altReport: 'Bunyan project report with quantities and costs', capReport: 'Project report: every cell can be edited.',
      altOsm: 'Neighborhood imported from OpenStreetMap in 3D', capOsm: 'A neighborhood imported from OpenStreetMap.',
      altVisit: 'Virtual visit of a living room', capVisit: 'The virtual visit, at eye level.',
      videoTitle: 'See Bunyan at work',
      videoLead: 'Four minutes with a real user: walls, furniture, 3D, sections and the bill of quantities. Narration in Arabic.',
      dlTitle: 'Try Bunyan free for 45 days',
      dlLead: 'Every feature, no credit card. Enter your name and email and the download link appears right away.',
      dl1: 'Windows 10 or 11 (64-bit), about 95 MB', dl2: 'At first start, choose “Start the free trial”',
      dl3: 'When the trial ends, Bunyan locks until a key is activated; your projects stay on your computer',
      dl4: 'Updates arrive from inside the program',
      name: 'Name', email: 'Email', phone: 'Phone (optional)',
      privacy: 'Your name and email are kept on the Bunyan license server, only to contact you about the program, and are shared with no one.',
      dlButton: 'Get the download link',
      guidesTitle: 'User guides',
      guidesLead: 'A tour of the interface, a tutorial from A to Z, every command menu by menu, and what is new in Bunyan. 15 pages with real screenshots.',
      buyTitle: 'Buy a license or ask a question',
      buyLead: 'Tell us how many computers and how you use it (design office, contractor, student, individual), and we send you the offer and the activation key. A license activates on one computer and can be moved to another.',
      buy1: 'Payment and activation directly with the developers', buy2: 'The key turns your trial into the full version, no reinstall',
      kindBuy: 'Buy a license', kindContact: 'Question or suggestion', computers: 'Number of computers', message: 'Your message', send: 'Send',
      devs: 'Abdelmoumen Deghbouche · Wassim Laouissi',
      gpl: 'Bunyan is based on Sweet Home 3D 7.5 by eTeks (Emmanuel Puybaret) and distributed under the GPL. The source code is available on request to everyone who receives the program.',
      sending: 'Sending…', required: 'Enter your name and a valid email address.', requiredMsg: 'Enter your name, a valid email address and your message.',
      rate: 'Too many requests from this connection. Try again in an hour.', network: 'The server does not answer. Check your connection and try again.',
      ready: 'Thank you! Your download link is valid for 24 hours.', noRelease: 'Thank you! The download is not available yet: we will email you.',
      download: 'Download Bunyan %v (%s MB)', sent: 'Thank you, your message is sent. We answer by email.',
      title: 'Bunyan · Architectural design in your language'
    },
    ar: {
      sending: 'جارٍ الإرسال…', required: 'اكتب اسمك وبريدًا إلكترونيًا صحيحًا.', requiredMsg: 'اكتب اسمك وبريدًا إلكترونيًا صحيحًا ورسالتك.',
      rate: 'طلبات كثيرة من هذا الاتصال. أعد المحاولة بعد ساعة.', network: 'الخادم لا يجيب. تحقّق من اتصالك وأعد المحاولة.',
      ready: 'شكرًا! رابط التحميل صالح لمدة 24 ساعة.', noRelease: 'شكرًا! التحميل غير متاح بعد، وسنراسلك.',
      download: 'حمّل بُنيان %v (%s ميغابايت)', sent: 'شكرًا، وصلت رسالتك. سنجيبك عبر البريد الإلكتروني.',
      altMain: 'نافذة بُنيان الرئيسية: مخطط بيت وعرض ثلاثي الأبعاد', altSection: 'مقطع ثلاثي الأبعاد لبيت في بُنيان',
      altReport: 'تقرير المشروع في بُنيان مع الكميات والتكاليف', altOsm: 'حيّ مستورد من OpenStreetMap بثلاثة أبعاد',
      altVisit: 'زيارة افتراضية لغرفة الجلوس'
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
    send(form, '/v1/signup', { name: name, email: email, phone: form.elements.phone.value.trim() }, function (answer, status) {
      status.className = 'status ok';
      var link = form.querySelector('.download-link');
      if (answer.download) {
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

  document.getElementById('contact').addEventListener('submit', function (event) {
    event.preventDefault();
    var form = event.target;
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    if (!name || !EMAIL.test(email) || !message) {
      fail(form.querySelector('.status'), 'requiredMsg');
      return;
    }
    var kind = form.querySelector('input[name=kind]:checked').value;
    var computers = form.elements.computers.value;
    if (kind === 'buy' && computers) {
      message = '[' + computers + ' PC] ' + message;
    }
    send(form, '/v1/contact', { kind: kind, name: name, email: email, phone: form.elements.phone.value.trim(), message: message },
      function (answer, status) {
        status.className = 'status ok';
        status.textContent = t('sent');
        form.elements.message.value = '';
      });
  });
}());
