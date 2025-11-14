// app.js
// helpers
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

// load persisted state
let LOCALE = localStorage.getItem('latvia_locale') || 'en';
let THEME = localStorage.getItem('latvia_theme') || 'dark';

// ELEMENTS 
const langSwitcher = $('#langSwitcher');
const themeToggle = $('#themeToggle');

// RECIPES data 
const RECIPES = {
  piragi: {
    img: "img/f1.jpg",
    en: {
      title: "Pīrāgi — Traditional Latvian Bacon Buns",
      subtitle: "A festive pastry filled with smoked bacon & caramelized onions",
      time: "Prep 90 min · Bake 20 min",
      servings: "20–30 buns",

      ingredients: [
        "500g all-purpose flour",
        "250ml warm milk",
        "50g butter",
        "1 egg",
        "7g yeast",
        "1 tsp sugar",
        "1 tsp salt",
        "200g smoked bacon (finely chopped)",
        "1 large onion (caramelized)",
        "Black pepper"
      ],

      steps: [
        "Warm the milk and dissolve the yeast with sugar. Let it activate for 10 minutes.",
        "Add flour, melted butter, salt and egg — knead until a soft dough forms.",
        "Let the dough rise in a warm place for 45–60 minutes.",
        "Meanwhile fry the bacon pieces and onions together until golden.",
        "Divide the dough into small circles and fill each with 1 spoon of bacon mixture.",
        "Fold, pinch edges, brush with egg wash.",
        "Bake at 180°C for 18–22 minutes until shiny and golden brown."
      ],

      notes:
        "In Latvia, Pīrāgi are served at Christmas, weddings and family celebrations. The smell of freshly baked Pīrāgi is considered a symbol of home and tradition."
    },

    lv: {
      title: "Pīrāgi — tradicionālie speķa pīrādziņi",
      subtitle: "Klasiski mīksti mīklas pīrādziņi ar kūpinātu speķi un sīpoliem",
      time: "90 min sagatavošana · 20 min cepšana",
      servings: "20–30 pīrāgi",

      ingredients: [
        "500g kviešu miltu",
        "250ml silta piena",
        "50g sviesta",
        "1 ola",
        "7g rauga",
        "1 tējk. cukura",
        "1 tējk. sāls",
        "200g kūpināta speķa",
        "1 liels sīpols",
        "Melnie pipari"
      ],

      steps: [
        "Sajauc siltu pienu ar raugu un cukuru, ļauj nostāvēties 10 min.",
        "Pievieno miltus, sviestu, sāli un olu — mīci, līdz iegūst mīkstu mīklu.",
        "Atstāj mīklu rūgt 45–60 min siltā vietā.",
        "Kamēr mīkla rūgst, apcep speķi un sīpolus.",
        "Sadali mīklu ripiņās, piepildi ar speķa masu.",
        "Aizspied malas, apsmērē ar olu.",
        "Cep 180°C 18–22 min līdz zeltainiem."
      ],

      notes:
        "Pīrāgi ir neatņemama svētku un ģimenes pasākumu sastāvdaļa — tie simbolizē mājīgumu un tradīcijas."
    }
  },

  greyPeas: {
    img: "img/f2.jpg",
    en: {
      title: "Grey Peas with Bacon",
      subtitle: "Warm, hearty, smoky winter dish loved across Latvia",
      time: "Prep 12 hours soaking + 40 min cooking",
      servings: "4 people",

      ingredients: [
        "400g Latvian grey peas (soaked overnight)",
        "150g smoked bacon",
        "1 onion",
        "Bay leaf",
        "Salt & pepper",
        "Optional: sour cream"
      ],

      steps: [
        "Soak grey peas in cold water for at least 10–12 hours.",
        "Drain, add fresh water, a bay leaf and boil for 35–40 min until soft.",
        "Chop bacon and onions, fry until crisp and golden.",
        "Mix peas with the bacon–onion mixture and season well.",
        "Serve hot with optional sour cream."
      ],

      notes:
        "This dish is traditionally eaten on New Year's Eve. Peas symbolize prosperity and good luck."
    },

    lv: {
      title: "Pelēkie zirņi ar speķi",
      subtitle: "Sātīgs un silts ziemas ēdiens — īsta Latvijas klasika",
      time: "12h mērcēšana + 40 min gatavošana",
      servings: "4 cilvēkiem",

      ingredients: [
        "400g pelēko zirņu",
        "150g kūpināta speķa",
        "1 sīpols",
        "Lauru lapa",
        "Sāls un pipari",
        "Pēc izvēles: skābais krējums"
      ],

      steps: [
        "Zirņus izmērcē aukstā ūdenī 10–12h.",
        "Nokāš, pievieno svaigu ūdeni un lauru lapu, vāra 35–40 min.",
        "Speķi un sīpolus apcep zeltainus.",
        "Sajauc ar zirņiem, pievieno garšvielas.",
        "Pasniedz karstus ar skābo krējumu."
      ],

      notes:
        "Latvijā zirņi simbolizē veiksmi un pārticību — īpaši Jaungada vakarā."
    }
  },

  sklandrausis: {
    img: "img/f3.jpg",
    en: {
      title: "Sklandrausis — Latvian Carrot & Rye Tart",
      subtitle: "A sweet, earthy, UNESCO-protected traditional pie",
      time: "Prep 40 min · Bake 30 min",
      servings: "10–12 mini pies",

      ingredients: [
        "200g rye flour",
        "100g wheat flour",
        "80g butter",
        "100ml warm water",
        "1 tsp salt",
        "2 large carrots (boiled & mashed)",
        "1 potato (boiled & mashed)",
        "2 tbsp sugar",
        "Pinch of cinnamon"
      ],

      steps: [
        "Mix rye flour, wheat flour, butter and water to form a stiff dough.",
        "Roll into thin rounds and shape into small tart shells.",
        "Mix mashed carrots with a little sugar and cinnamon.",
        "Mash the potato separately for a second layer.",
        "Spread potato layer first, carrot layer on top.",
        "Bake at 180°C for 25–30 minutes until edges crisp."
      ],

      notes:
        "Sklandrausis originates from the Kurzeme region and is protected as a Latvian national heritage food. Sweet, earthy and incredibly nostalgic."
    },

    lv: {
      title: "Sklandrausis — burkānu–kartupeļu rudzu plātsmaize",
      subtitle: "Sena kurzemnieku īpašā recepte — salda, maiga un tradicionāla",
      time: "40 min sagatavošana · 30 min cepšana",
      servings: "10–12 mazās plātsmaizes",

      ingredients: [
        "200g rudzu miltu",
        "100g kviešu miltu",
        "80g sviesta",
        "100ml silta ūdens",
        "1 tējk. sāls",
        "2 burkāni (novārīti un sablenderēti)",
        "1 kartupelis (novārīts un saspiessts)",
        "2 ēdk. cukura",
        "Šķipsniņa kanēļa"
      ],

      steps: [
        "Sajauc rudzu miltus, kviešu miltus, sviestu un ūdeni, līdz iegūst stingru mīklu.",
        "Izveltnē plānas ripiņas, veido mazas formas.",
        "Burkānus sajauc ar cukuru un kanēli.",
        "Kartupeļus izmanto kā pirmo slāni.",
        "Pēc tam uzklāj burkānu masu.",
        "Cep 180°C 25–30 min."
      ],

      notes:
        "Sklandrausis ir UNESCO aizsargāts Latvijas kulinārā mantojuma produkts — garša ir sātīga, saldena un dabīgi zemes tonī."
    }
  }
};

// TRANSLATIONS
const TRANSLATIONS = {
  en: {
    nav:{home:'Home',history:'History',food:'Cuisine',gallery:'Gallery'},
    heroTitle: 'Explore the Heart of Latvia — Culture, Nature & Flavor 🇱🇻',
    heroSub: 'From Riga’s Art Nouveau facades to Gauja’s sandstone cliffs — Latvia is cinematic and surprising.',
    ctaExplore:'Discover Latvia 🚀', ctaGallery:'View Gallery 📸', ctaPlan:'Plan Trip 🧭'
  },
  lv: {
    nav:{home:'Sākums',history:'Vēsture',food:'Virtuve',gallery:'Galerija'},
    heroTitle: 'Izpētiet Latvijas sirdi — kultūra, daba un garša 🇱🇻',
    heroSub: 'No Rīgas jūgendstila fasādēm līdz Gaujas smilšakmens klintīm — Latvija ir kinematogrāfiska un pārsteidzoša.',
    ctaExplore:'Atklājiet Latviju 🚀', ctaGallery:'Skatīt galeriju 📸', ctaPlan:'Plānot 🧭'
  }
};

// THEME functions
function applyTheme(theme){
  THEME = theme;
  if(theme === 'light') document.body.classList.add('light');
  else document.body.classList.remove('light');
  if($('#themeToggle')) $('#themeToggle').textContent = theme === 'light' ? '☀️' : '🌙';
  localStorage.setItem('latvia_theme', theme);
  
}
applyTheme(THEME);
if($('#themeToggle')) $('#themeToggle').addEventListener('click', ()=> applyTheme(document.body.classList.contains('light') ? 'dark' : 'light'));

// TRANSLATION function
function translateAll(locale){
  LOCALE = locale;
  localStorage.setItem('latvia_locale', locale);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  // navbar
  if($('#navHome')) $('#navHome').textContent = t.nav.home;
  if($('#navHistory')) $('#navHistory').textContent = t.nav.history;
  if($('#navFood')) $('#navFood').textContent = t.nav.food;
  if($('#navGallery')) $('#navGallery').textContent = t.nav.gallery;

  // hero
  const heroH1 = $('#heroH1');
  const heroP = $('#heroP');
  if(heroH1) heroH1.innerHTML = (t.heroTitle) + ' <span class="emoji-wiggle">🇱🇻✨</span>';
  if(heroP) heroP.textContent = t.heroSub;

  // CTAs
  if($('#ctaExplore')) $('#ctaExplore').textContent = t.ctaExplore;
  if($('#ctaGallery')) $('#ctaGallery').textContent = t.ctaGallery;
  if($('#ctaItineraries')) $('#ctaItineraries').textContent = (locale === 'lv' ? 'Plānot' : 'Plan Trip');
}
translateAll(LOCALE);

// wire language switcher
if(langSwitcher){
  langSwitcher.value = LOCALE;
  langSwitcher.addEventListener('change', e => translateAll(e.target.value));
}

// MODALS - open/close helpers
function showModal(id){
  const m = document.getElementById(id);
  if(!m) return;
  m.classList.add('open');
  m.classList.add('visible');
  m.style.display = 'flex';
  m.setAttribute('aria-hidden','false');
}
function hideModal(id){
  const m = document.getElementById(id);
  if(!m) return;
  m.classList.remove('open');
  m.style.display = 'none';
  m.setAttribute('aria-hidden','true');
}

// Card modal
function openCardModal(title, sub, img){
  const node = $('#cardModal');
  if(!node) return;
  $('#cardModalTitle').textContent = title || '';
  $('#cardModalSub').textContent = sub || '';
  $('#cardModalImg').src = img || '';
  $('#cardModalBody').innerHTML = `<p style="color:var(--muted);margin-top:8px">${sub || ''}</p>
    <ul style="color:var(--muted);margin-top:8px">
      <li>Best time: early morning or late afternoon</li>
      <li>Nearby: cafes, museums, guided tours</li>
    </ul>`;
  showModal('cardModal');
}
function closeCardModal(){ hideModal('cardModal'); }

// Image modal
function openImageModal(src, caption){
  if($('#imageModalImg')) $('#imageModalImg').src = src || '';
  if($('#imageModalTitle')) $('#imageModalTitle').textContent = caption || '';
  if($('#imageModalCaption')) $('#imageModalCaption').textContent = caption ? caption + ' • Click close or Esc to dismiss.' : '';
  showModal('imageModal');
}
function closeImageModal(){ hideModal('imageModal'); }

// Recipe modal
function openRecipeModal(id){
  const r = RECIPES[id];
  if(!r) return;
  const data = r[LOCALE] || r.en || {};
  $('#recipeModalTitle').textContent = data.title || id;
  $('#recipeModalSub').textContent = (data.subtitle ? data.subtitle : '') + (data.time ? ' • ' + data.time : '');
  $('#recipeModalImg').src = r.img || '';
  let html = `<div style="color:var(--muted)"><strong>Serves:</strong> ${data.servings || '—'}</div>`;
  if(data.ingredients){
    html += '<h4 style="color:#fff;margin-top:8px">Ingredients</h4><ul style="color:var(--muted);margin-left:18px">';
    data.ingredients.forEach(i=> html += `<li>${i}</li>`);
    html += '</ul>';
  }
  if(data.steps){
    html += '<h4 style="color:#fff;margin-top:8px">Steps</h4><ol style="color:var(--muted);margin-left:18px">';
    data.steps.forEach(s=> html += `<li style="margin-bottom:8px">${s}</li>`);
    html += '</ol>';
  }
  $('#recipeModalContent').innerHTML = html;
  showModal('recipeModal');
}
function closeRecipeModal(){ hideModal('recipeModal'); }

// Plan form
$('#planForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const days = Math.max(1, Math.min(30, Number($('#planDays').value || 5)));
  const focus = $('#planFocus').value || 'mix';
  const out = $('#planOutput');
  let html = `<h4 style="color:#fff">Suggested ${days}-day plan</h4><ul style="color:var(--muted);margin-left:18px">`;
  for(let i=0;i<days;i++){
    html += `<li>Day ${i+1}: ${
      focus === 'history' ? 'Riga Old Town & museums' :
      focus === 'nature' ? 'Gauja hike & coastal walk' : 'Mixed: sightseeing, nature & food'
    }</li>`;
  }
  html += '</ul>';
  out.innerHTML = html; out.style.display = 'block';
  out.scrollIntoView({behavior:'smooth', block:'center'});
});

// close on ESC
window.addEventListener('keydown', e => {
  if(e.key === 'Escape'){
    ['cardModal','imageModal','recipeModal'].forEach(id=>{
      const n = document.getElementById(id);
      if(n && n.style.display !== 'none') hideModal(id);
    });
  }
});

// click backdrop to close
$$('.modal-backdrop').forEach(back => {
  back.addEventListener('click', ev=>{
    if(ev.target === back) back.style.display = 'none';
  });
});

// hero image fallback 
(function heroFallback(){
  const bg = document.getElementById('heroBg');
  if(!bg) return;
  const computed = bg.style.backgroundImage || '';
  const url = computed.replace(/^url\(["']?|["']?\)$/g,'') || '';
  const img = new Image();
  img.onload = ()=>{};
  img.onerror = ()=> { bg.style.backgroundImage = "url('https://upload.wikimedia.org/wikipedia/commons/0/0c/Gauja_national_park_latvia.jpg')"; };
  if(url) img.src = url;
})();

// micro interactions (emoji wiggle)
setInterval(()=> {
  $$('.emoji-wiggle').forEach(el => el.classList.toggle('opacity-80'));
}, 1100);


$$('button, a').forEach(el=>{
  
  if(!el.classList.contains('btn-animated') && (el.tagName === 'BUTTON' || el.tagName === 'A')){
    
    el.classList.add('btn-animated');
  }
});

// smooth scroll for internal anchors
$$('a[href^="#"]').forEach(a=> a.addEventListener('click', e=>{
  const href = a.getAttribute('href');
  if(href && href.startsWith('#')){
    e.preventDefault();
    const t = document.querySelector(href);
    if(t) t.scrollIntoView({behavior:'smooth', block:'start'});
  }
}));

// initial translations + theme reapply
translateAll(LOCALE);
applyTheme(THEME);
