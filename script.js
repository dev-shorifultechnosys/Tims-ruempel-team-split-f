// YEAR
  document.getElementById('year').textContent = new Date().getFullYear();

  // STICKY NAV STYLE
  const nav = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 8) { nav.className = 'sticky top-0 z-50 transition-all duration-300 glass border-b border-border shadow-soft'; }
    else { nav.className = 'sticky top-0 z-50 transition-all duration-300 bg-background/60 backdrop-blur-sm'; }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // MOBILE MENU
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const menuIcon = document.getElementById('menuIcon');
  menuBtn.addEventListener('click', () => {
    const hidden = mobileNav.classList.toggle('hidden');
    menuIcon.innerHTML = hidden ? '<use href="#i-menu"/>' : '<use href="#i-x"/>';
  });

  // CONTACT AGREE
  const agree = document.getElementById('agree');
  const submitBtn = document.getElementById('submitBtn');
  agree.addEventListener('change', () => { submitBtn.disabled = !agree.checked; });

  // SERVICES
  const services = [
    { img:'assets/service-entruempelung.jpg', title:'Entrümpelung', text:'Wir helfen Ihnen, unerwünschte Dinge loszuwerden – geplant, organisiert und stressfrei.' },
    { img:'assets/service-haushaltsaufloesung.jpg', title:'Haushaltsauflösung', text:'Sortieren, verpacken, entsorgen. Wertvolles wird auf Wunsch verkauft oder gespendet.' },
    { img:'assets/service-wohnungsaufloesung.jpg', title:'Wohnungsauflösung', text:'Egal ob nach Umzug, Todesfall oder Verkleinerung – wir übernehmen alles.' },
    { img:'assets/service-firmenaufloesung.jpg', title:'Firmenauflösung', text:'Maßgeschneiderte Lösungen für Unternehmen – schnell, diskret und sauber abgewickelt.' },
    { img:'assets/service-transporte.jpg', title:'Transporte', text:'Privat oder gewerblich. Sicher verpackt und zuverlässig ans Ziel gebracht.' },
    { img:'assets/service-wertanrechnung.jpg', title:'Wertanrechnung', text:'Transparente und faire Anrechnung verwertbarer Gegenstände – direkt vor Ort.' },
    { img:'assets/service-todesfall.jpg', title:'Todesfall Entrümpelung', text:'Einfühlsam und diskret – mit Respekt vor persönlichen Erinnerungen.' },
    { img:'assets/service-abbruch.jpg', title:'Abbrucharbeiten', text:'Teilabriss oder kompletter Rückbau – sicher, fachgerecht und sauber entsorgt.' },
    { img:'assets/service-messie.jpg', title:'Messie Wohnung', text:'Gründlich, diskret und ohne Vorurteile – Schritt für Schritt wieder bewohnbar.' },
  ];
  document.getElementById('servicesGrid').innerHTML = services.map((s,i)=>`
    <a href="#kontakt" class="group relative rounded-3xl bg-card border border-border overflow-hidden shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300">
      <div class="relative aspect-[5/3] overflow-hidden">
        <img src="${s.img}" alt="${s.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div class="absolute inset-0 bg-gradient-to-t from-navy-deep/40 to-transparent"></div>
        <span class="absolute top-3 left-3 inline-flex items-center justify-center w-8 h-8 rounded-lg glass-dark text-white text-[12px] font-bold">${String(i+1).padStart(2,'0')}</span>
      </div>
      <div class="p-5">
        <div class="flex items-start justify-between gap-3">
          <h3 class="font-display font-bold text-navy-deep text-[20px]">${s.title}</h3>
          <span class="inline-flex w-9 h-9 rounded-xl bg-muted items-center justify-center text-navy-deep group-hover:bg-cyan group-hover:text-white transition-colors"><svg data-icon class="w-4 h-4"><use href="#i-arrow-up-right"/></svg></span>
        </div>
        <p class="mt-2 text-[14px] leading-relaxed text-slate-cool">${s.text}</p>
      </div>
    </a>`).join('');

  // BENEFITS
  const benefits = [
    { icon:'i-user-check', title:'Direkter Service vom Profi', text:'Vom Erstkontakt bis zur Umsetzung – kurze Wege, klare Kommunikation, eingespieltes Team.' },
    { icon:'i-msg-heart', title:'Persönlicher Ansprechpartner', text:'Eine feste Kontaktperson von Anfang an. Sie wissen jederzeit, an wen Sie sich wenden können.' },
    { icon:'i-scale', title:'Transparent & fair kalkuliert', text:'Keine versteckten Kosten. Klare Festpreisangebote, individuell auf Sie abgestimmt.' },
    { icon:'i-cal', title:'Flexible Terminvergabe', text:'Auch kurzfristige Termine oder Wochenend-Einsätze sind möglich – wir richten uns nach Ihnen.' },
    { icon:'i-leaf', title:'Umweltgerechte Entsorgung', text:'Sortenreine Trennung und zertifizierte Verwertung nach aktuellen Umweltstandards.' },
    { icon:'i-shield', title:'Rundum-sorglos-Service', text:'Planung, Durchführung, besenreine Übergabe – wir übernehmen alles für Sie.' },
  ];
  document.getElementById('benefitsGrid').innerHTML = benefits.map(b=>`
    <div class="group rounded-3xl bg-card border border-border p-6 shadow-soft hover:shadow-elevated hover:border-cyan/40 transition-all">
      <span class="inline-flex w-12 h-12 rounded-2xl bg-cyan-gradient items-center justify-center text-white shadow-soft"><svg data-icon class="w-5 h-5"><use href="#${b.icon}"/></svg></span>
      <h3 class="mt-4 font-display font-bold text-navy-deep text-[19px]">${b.title}</h3>
      <p class="mt-2 text-[14.5px] leading-relaxed text-slate-cool">${b.text}</p>
    </div>`).join('');

  // REVIEWS
  const reviews = [
    { name:'Martina Scholz', role:'Privat', text:'Die Entrümpelung meiner alten Wohnung verlief absolut reibungslos. Das Team war pünktlich, freundlich und hat extrem sorgfältig gearbeitet.' },
    { name:'Thomas Krüger', role:'Privat', text:'Nach dem Todesfall in der Familie stand eine komplette Haushaltsauflösung an. Tim hat uns mit viel Einfühlungsvermögen und Professionalität unterstützt.' },
    { name:'Leonie Hartmann', role:'Privat', text:'Innerhalb weniger Stunden war alles besenrein. Das Team war super organisiert und freundlich. Absolut respektvoller Umgang mit meinen Sachen.' },
    { name:'Markus Heller', role:'Privat', text:'Tim war nicht nur am sympathischsten, sondern auch am transparentesten beim Preis. Eine klare Empfehlung!' },
    { name:'Sabine Albrecht', role:'Privat', text:'Ich war begeistert, wie schnell das Team reagieren konnte. Die Kommunikation war super und das Ergebnis hat meine Erwartungen übertroffen.' },
    { name:'Andreas Vogt', role:'Privat', text:'Die Entrümpelung unseres Hauses nach dem Umzug war in kürzester Zeit erledigt. Sauber, schnell und absolut zuverlässig.' },
    { name:'Claudia Neumann', role:'Privat', text:'Das Team hat mit viel Respekt und Feingefühl gearbeitet – das war nicht selbstverständlich. Schnell, sauber und mit viel Fingerspitzengefühl.' },
    { name:'Katharina Seidel', role:'Gewerbe', text:'Die Entrümpelung eines alten Gewerbeobjekts war kein leichtes Projekt, aber Tims Rümpel-Team hat es mit Leichtigkeit gemeistert.' },
  ];
  document.getElementById('reviewsGrid').innerHTML = reviews.map(r=>`
    <article class="relative rounded-3xl bg-card border border-border p-6 shadow-soft hover:shadow-elevated transition-shadow">
      <svg data-icon class="absolute -top-3 left-5 w-8 h-8 text-cyan" style="fill:color-mix(in oklab, var(--cyan) 20%, transparent)"><use href="#i-quote"/></svg>
      <div class="text-mint">★★★★★</div>
      <p class="mt-3 text-[14.5px] leading-relaxed text-slate-cool">„${r.text}"</p>
      <div class="mt-5 pt-4 border-t border-border flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-cyan-gradient text-white font-bold flex items-center justify-center font-display">${r.name.charAt(0)}</div>
        <div><div class="font-semibold text-navy-deep text-[14px]">${r.name}</div><div class="text-[12px] text-slate-cool">${r.role} · Google</div></div>
      </div>
    </article>`).join('');

  // FAQ
  const faqs = [
    { q:'Was kostet eine Entrümpelung bei Tims Rümpel-Team?', a:'Die Kosten hängen vom Aufwand, der Menge des zu entsorgenden Materials und dem Arbeitsaufwand ab. Nach einer kostenlosen Besichtigung erhalten Sie ein transparentes Festpreisangebot – ohne versteckte Kosten.' },
    { q:'Wie schnell kann eine Entrümpelung durchgeführt werden?', a:'Wir sind flexibel und reagieren schnell: Oft können wir innerhalb von 24 bis 72 Stunden mit der Entrümpelung beginnen. Auch kurzfristige Termine sind möglich.' },
    { q:'Muss ich bei der Entrümpelung persönlich anwesend sein?', a:'Nein. Nach einer Schlüsselübergabe oder in Absprache per Telefon oder E-Mail übernehmen wir die komplette Entrümpelung zuverlässig und diskret.' },
    { q:'Wie entsorgt ihr den anfallenden Müll?', a:'Alle Abfälle werden fachgerecht getrennt und an zertifizierte Entsorgungsstellen übergeben – für eine umweltgerechte Entrümpelung.' },
    { q:'Welche Bereiche entrümpelt ihr?', a:'Wohnungen, Häuser, Keller, Dachböden, Garagen, Schuppen, Lagerhallen und sogar ganze Firmengebäude. Egal ob Teilentrümpelung oder komplette Haushaltsauflösung.' },
    { q:'Wie läuft eine Entrümpelung bei euch ab?', a:'Sie kontaktieren uns, wir besichtigen die Räumlichkeiten kostenlos, erstellen ein Festpreisangebot und erledigen anschließend die komplette Entrümpelung – schnell, sauber, zuverlässig.' },
    { q:'Gibt es bei euch versteckte Kosten?', a:'Nein. Sie erhalten ein faires Festpreisangebot – klar kalkuliert, ohne böse Überraschungen am Ende.' },
    { q:'Seid ihr versichert, falls etwas beschädigt wird?', a:'Ja, selbstverständlich sind wir haftpflichtversichert. Sollte doch ein Schaden entstehen, übernehmen wir die Verantwortung.' },
  ];
  const faqList = document.getElementById('faqList');
  faqList.innerHTML = faqs.map((f,i)=>`
    <div class="faq-item border-b border-border last:border-b-0" data-index="${i}">
      <button type="button" class="faq-btn w-full flex items-center gap-4 text-left px-5 lg:px-6 py-5 hover:bg-muted/60 transition-colors" aria-expanded="${i===0}">
        <span class="faq-ico shrink-0 inline-flex w-9 h-9 rounded-xl items-center justify-center transition-colors ${i===0?'bg-cyan text-white':'bg-muted text-navy-deep'}">
          <svg data-icon class="w-4 h-4"><use href="#${i===0?'i-minus':'i-plus'}"/></svg>
        </span>
        <span class="font-display font-bold text-navy-deep text-[16.5px] lg:text-[18px] leading-snug">${f.q}</span>
      </button>
      <div class="faq-panel grid transition-[grid-template-rows] duration-300 ease-out ${i===0?'grid-rows-[1fr]':'grid-rows-[0fr]'}">
        <div class="overflow-hidden"><p class="px-5 lg:px-6 pb-6 pl-[68px] text-[15px] leading-relaxed text-slate-cool">${f.a}</p></div>
      </div>
    </div>`).join('');
  faqList.querySelectorAll('.faq-btn').forEach((btn)=>{
    btn.addEventListener('click', ()=>{
      const item = btn.closest('.faq-item');
      const open = item.querySelector('.faq-panel').classList.contains('grid-rows-[1fr]');
      faqList.querySelectorAll('.faq-item').forEach((el)=>{
        el.querySelector('.faq-panel').className = 'faq-panel grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[0fr]';
        el.querySelector('.faq-btn').setAttribute('aria-expanded','false');
        const ico = el.querySelector('.faq-ico');
        ico.className = 'faq-ico shrink-0 inline-flex w-9 h-9 rounded-xl items-center justify-center transition-colors bg-muted text-navy-deep';
        ico.querySelector('use').setAttribute('href','#i-plus');
      });
      if(!open){
        item.querySelector('.faq-panel').className = 'faq-panel grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[1fr]';
        btn.setAttribute('aria-expanded','true');
        const ico = item.querySelector('.faq-ico');
        ico.className = 'faq-ico shrink-0 inline-flex w-9 h-9 rounded-xl items-center justify-center transition-colors bg-cyan text-white';
        ico.querySelector('use').setAttribute('href','#i-minus');
      }
    });
  });
