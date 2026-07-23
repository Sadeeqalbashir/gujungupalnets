/* ============================================================
   DATA
============================================================ */
const MINERALS = [
  {code:'MIN-01', cat:'Precious Metal', name:'Gold', c1:'#F0CE7A', c2:'#8A6423', desc:"Explored and supplied for jewellery, electronics and reserve assets; prized for its resistance to corrosion and high conductivity."},
  {code:'MIN-02', cat:'Battery Metal', name:'Lithium', c1:'#CFC6EB', c2:'#6E6193', desc:"Includes lepidolite ore. A critical input for battery and energy-storage manufacturing worldwide."},
  {code:'MIN-03', cat:'Electronics Ore', name:'Tantalite', c1:'#5C5145', c2:'#201A15', desc:"Source of tantalum, used in capacitors for consumer electronics and in high-performance aerospace alloys."},
  {code:'MIN-04', cat:'Industrial Ore', name:'Tin Ore', c1:'#D4D8DB', c2:'#767C81', desc:"Refined into tin for solder, protective coatings and specialty alloys used across manufacturing."},
  {code:'MIN-05', cat:'Industrial Ore', name:'Lead Ore', c1:'#868C91', c2:'#34383B', desc:"Supplied for battery production, radiation shielding, and a range of industrial alloys."},
  {code:'MIN-06', cat:'Industrial Ore', name:'Zinc Ore', c1:'#BED0D3', c2:'#5C6E72', desc:"Used in galvanizing steel, die-casting and alloy production across construction and manufacturing."},
  {code:'MIN-07', cat:'Base Metal', name:'Copper Ore', c1:'#E0A377', c2:'#8B4A2B', desc:"Essential to electrical wiring, electronics and construction &mdash; a cornerstone of modern infrastructure."},
  {code:'MIN-08', cat:'Electronics Ore', name:'Columbite', c1:'#4A4038', c2:'#161310', desc:"A key source of niobium and tantalum, used in specialty steel alloys and electronic components."},
  {code:'MIN-09', cat:'Industrial Minerals', name:'Other Minerals', c1:'#E3DCC4', c2:'#8C8570', desc:"Aggregates and specialty industrial minerals supporting construction and manufacturing needs."},
];

/* Faceted "ore specimen" artwork — one shared gem-cut silhouette, recoloured per mineral.
   Built as SVG so it stays crisp at any size and needs no external image assets. */
function oreArt(id, c1, c2){
  return `<svg viewBox="0 0 100 92" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <polygon points="50,4 87,29 78,80 22,80 13,29" fill="url(#g${id})"/>
    <polygon points="50,4 68,40 50,80 32,40" fill="#000" opacity=".12"/>
    <polygon points="50,4 68,40 87,29" fill="#fff" opacity=".16"/>
    <path d="M50,4 L50,80 M50,4 L87,29 M50,4 L13,29 M13,29 L32,40 M87,29 L68,40 M22,80 L32,40 M78,80 L68,40"
      stroke="rgba(0,0,0,.28)" stroke-width="1" fill="none"/>
  </svg>`;
}

const SERVICES = [
  {n:'01', title:'Solid Mineral Exploration & Mining', tag:'Exploration & Production', icon:'mountain',
    items:['Exploration & development','Extraction operations','Solid mineral supply','Efficient, responsible mining from exploration to production']},
  {n:'02', title:'Geological Survey & Exploration', tag:'Technical Survey', icon:'compass',
    items:['Geological mapping','Mineral exploration','Geophysical surveys','Geochemical sampling','Mineral resource evaluation','Prospecting & site investigation','Reserve estimation','Geological reporting']},
  {n:'03', title:'Mining Consultancy', tag:'Advisory Services', icon:'briefcase',
    items:['Mining project development','Technical due diligence','Mining investment advisory','Feasibility studies','Mining business planning','Regulatory compliance','Mining license advisory','Environmental & safety guidance']},
  {n:'04', title:'Mineral Export & Import', tag:'International Trade', icon:'exchange',
    items:['Mineral export documentation','International trade support','Customs documentation','Export logistics','Mineral quality inspection','Buyer & supplier sourcing']},
  {n:'05', title:'Supply of Mining Equipment', tag:'Equipment & Machinery', icon:'gear',
    items:['Jaw crushers','Ball mills','Vibrating screens','Washing plants','Excavators & bulldozers','Drilling machines','Laboratory equipment','Mineral processing plants','Safety equipment']},
  {n:'06', title:'Mineral Processing Solutions', tag:'Beneficiation', icon:'filter',
    items:['Crushing & grinding','Screening & washing','Gravity separation','Dense media separation (DMS)','Laboratory testing','Ore beneficiation']},
  {n:'07', title:'Mining Licenses & Regulatory Support', tag:'Documentation', icon:'document',
    items:['Small-scale mining license (SSML)','Exploration license (EL)','Quarry lease','Possess / purchase permit','Export permit','Mineral title advisory','Mining documentation support']},
  {n:'08', title:'Procurement & Logistics', tag:'Supply Chain', icon:'truck',
    items:['Mineral transportation','Equipment procurement','Site logistics','Warehousing','Supply chain management']},
];

const WHY = [
  {t:'Experienced Team', d:'Skilled geologists and mining professionals across every discipline.'},
  {t:'Integrity & Transparency', d:'High standards maintained in every engagement and transaction.'},
  {t:'Reliable Supply', d:'Consistent, quality mineral supply for local and international clients.'},
  {t:'Modern Solutions', d:'Contemporary mining methods and processing equipment.'},
  {t:'Safety & Sustainability', d:'Committed to environmental responsibility and safe operations.'},
  {t:'Strong Industry Network', d:'Established relationships across the mining value chain.'},
  {t:'Timely Delivery', d:'Projects and orders delivered on schedule, every time.'},
  {t:'Customer-Focused', d:'Services shaped around each client\'s specific goals.'},
];

const INDUSTRIES = ['Mining Companies','Manufacturing Industries','Export Companies','Government Agencies','Construction Companies','International Buyers','Investment Firms','Research Institutions'];

const VALUES = ['Integrity','Professionalism','Excellence','Innovation','Sustainability','Safety','Accountability','Customer Satisfaction'];

const ICONS = {
  mountain:'<path d="M3 20l6-11 4 6 3-5 5 10H3z"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5l-2 5-5 2 2-5z"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/>',
  exchange:'<path d="M7 3l4 4-4 4M3 7h8M17 21l-4-4 4-4M21 17h-8"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.9 2.9l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.6V21a2 2 0 01-4 0v-.2a1.7 1.7 0 00-1-1.5 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.9-2.9l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.6-1H3a2 2 0 010-4h.2a1.7 1.7 0 001.5-1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.9-2.9l.1.1a1.7 1.7 0 001.9.3H9a1.7 1.7 0 001-1.6V3a2 2 0 014 0v.2a1.7 1.7 0 001 1.5 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.9 2.9l-.1.1a1.7 1.7 0 00-.3 1.9V9a1.7 1.7 0 001.6 1H21a2 2 0 010 4h-.2a1.7 1.7 0 00-1.5 1z"/>',
  filter:'<path d="M4 4h16l-6 8v6l-4 2v-8z"/>',
  document:'<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/>',
  truck:'<rect x="1" y="6" width="14" height="11"/><path d="M15 10h4l3 3v4h-7z"/><circle cx="6" cy="19" r="1.6"/><circle cx="17.5" cy="19" r="1.6"/>',
  check:'<path d="M20 6L9 17l-5-5"/>'
};
function icon(name,cls){ return `<svg class="${cls||''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||''}</svg>`; }

/* ============================================================
   RENDER
============================================================ */
document.getElementById('ledgerGrid').innerHTML = MINERALS.map((m,i)=>`
  <button class="ore${i===0?' active':''}" data-index="${i}">
    <div class="art">${oreArt('card'+i, m.c1, m.c2)}</div>
    <div class="code">${m.code} &middot; ${m.cat}</div>
    <div class="name">${m.name}</div>
  </button>`).join('');

document.getElementById('accordion').innerHTML = SERVICES.map((s,i)=>`
  <div class="acc-item${i===0?' open':''}" data-index="${i}">
    <button class="acc-head">
      <span class="num">SVC&nbsp;${s.n}</span>
      <span class="icon-wrap">${icon(s.icon)}</span>
      <span class="title"><h3>${s.title}</h3><p>${s.tag}</p></span>
      <span class="chev">${icon('check').replace('stroke-width="1.6"','stroke-width="2"').replace('<path d="M20 6L9 17l-5-5"/>','<path d="M12 5v14M5 12h14"/>')}</span>
    </button>
    <div class="acc-panel">
      <div class="acc-panel-inner">
        ${s.items.map(it=>`<div class="tick">${icon('check')}<span>${it}</span></div>`).join('')}
      </div>
    </div>
  </div>`).join('');

document.getElementById('whyGrid').innerHTML = WHY.map(w=>`
  <div class="why-item reveal">${icon('check')}<h4>${w.t}</h4><p>${w.d}</p></div>`).join('');

document.getElementById('chipCloud').innerHTML = INDUSTRIES.map(i=>`<div class="chip">${i}</div>`).join('');

document.getElementById('valuesGrid').innerHTML = VALUES.map((v,i)=>`
  <div class="value-item reveal"><div class="vi-num">${String(i+1).padStart(2,'0')}</div><h4>${v}</h4><p>Woven into how our teams plan, operate and deliver every engagement.</p></div>`).join('');

/* ============================================================
   HEADER SCROLL STATE + ACTIVE LINK
============================================================ */
const header = document.getElementById('siteHeader');
const navLinks = document.querySelectorAll('nav.primary-nav a');
const sections = ['about','minerals','services','why','industries','contact'].map(id=>document.getElementById(id));

function onScroll(){
  header.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('backTop')?.classList.toggle('show', window.scrollY > 600);
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

const navObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const id = entry.target.id;
      navLinks.forEach(a=> a.classList.toggle('active', a.getAttribute('href') === '#'+id));
    }
  });
},{ rootMargin:'-45% 0px -50% 0px' });
sections.forEach(s=> s && navObserver.observe(s));

/* mobile nav toggle */
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');
const iconOpen = document.getElementById('navIconOpen');
const iconClose = document.getElementById('navIconClose');
navToggle.addEventListener('click', ()=>{
  const isOpen = primaryNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  iconOpen.style.display = isOpen ? 'none' : 'block';
  iconClose.style.display = isOpen ? 'block' : 'none';
});
navLinks.forEach(a=> a.addEventListener('click', ()=>{
  primaryNav.classList.remove('open');
  iconOpen.style.display='block'; iconClose.style.display='none';
}));

/* ============================================================
   SCROLL REVEAL
============================================================ */
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
  });
},{ threshold:.15 });
document.querySelectorAll('.reveal').forEach(el=> revealObserver.observe(el));

/* ============================================================
   COUNTERS
============================================================ */
const counters = document.querySelectorAll('.stat h3[data-count]');
const countObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count,10);
    let cur = 0;
    const step = Math.max(1, Math.round(target/40));
    const t = setInterval(()=>{
      cur += step;
      if(cur >= target){ cur = target; clearInterval(t); }
      el.textContent = cur;
    }, 30);
    countObserver.unobserve(el);
  });
},{ threshold:.6 });
counters.forEach(c=> countObserver.observe(c));

/* ============================================================
   MINERAL LEDGER INTERACTION
============================================================ */
const oreButtons = document.querySelectorAll('.ore');
function setOre(i){
  const m = MINERALS[i];
  oreButtons.forEach(b=> b.classList.toggle('active', +b.dataset.index === i));
  document.getElementById('oreDetailSwatch').innerHTML = oreArt('detail', m.c1, m.c2);
  document.getElementById('oreDetailTag').textContent = `${m.code} \u00b7 ${m.cat.toUpperCase()}`;
  document.getElementById('oreDetailName').textContent = m.name;
  document.getElementById('oreDetailDesc').innerHTML = m.desc;
}
oreButtons.forEach(b=> b.addEventListener('click', ()=> setOre(+b.dataset.index)));
setOre(0);

/* 3D tilt-on-hover for the mineral ledger cards — the page's signature interactive moment */
oreButtons.forEach(card=>{
  card.addEventListener('mousemove', (e)=>{
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', ()=>{ card.style.transform = ''; });
});

/* Subtle parallax tilt on the hero emblem, following the cursor across the hero section */
const heroEmblem = document.querySelector('.hero-emblem');
const heroSection = document.querySelector('.hero');
if(heroEmblem && heroSection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  heroSection.addEventListener('mousemove', (e)=>{
    const r = heroSection.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    heroEmblem.style.transform = `rotateY(${x*14}deg) rotateX(${-y*14}deg)`;
  });
  heroSection.addEventListener('mouseleave', ()=>{ heroEmblem.style.transform = ''; });
}

/* ============================================================
   ACCORDION
============================================================ */
document.querySelectorAll('.acc-item').forEach(item=>{
  const head = item.querySelector('.acc-head');
  const panel = item.querySelector('.acc-panel');
  head.addEventListener('click', ()=>{
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item.open').forEach(o=>{
      o.classList.remove('open');
      o.querySelector('.acc-panel').style.maxHeight = null;
    });
    if(!isOpen){
      item.classList.add('open');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});
window.addEventListener('load', ()=>{
  const openPanel = document.querySelector('.acc-item.open .acc-panel');
  if(openPanel) openPanel.style.maxHeight = openPanel.scrollHeight + 'px';
});

/* ============================================================
   CONTACT FORM
============================================================ */
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const submitLabel = document.getElementById('submitLabel');

function validateField(field){
  const input = field.querySelector('input,select,textarea');
  let valid = true;
  if(field.dataset.field === 'email'){
    valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  } else if(field.dataset.field === 'message'){
    valid = input.value.trim().length >= 8;
  } else {
    valid = input.value.trim().length > 1;
  }
  field.classList.toggle('invalid', !valid);
  return valid;
}

form?.addEventListener('submit', function(e){
  e.preventDefault();
  const fields = form.querySelectorAll('.field');
  let allValid = true;
  fields.forEach(f=>{ if(!validateField(f)) allValid = false; });
  if(!allValid) return;

  submitBtn.classList.add('loading');
  submitLabel.textContent = 'Sending...';

  setTimeout(()=>{
    document.getElementById('formFields').classList.add('hide');
    document.getElementById('formSuccess').classList.add('show');
    submitBtn.classList.remove('loading');
    submitLabel.textContent = 'Send Message';
  }, 900);
});

document.getElementById('resetForm')?.addEventListener('click', ()=>{
  form.reset();
  document.querySelectorAll('.field').forEach(f=> f.classList.remove('invalid'));
  document.getElementById('formSuccess').classList.remove('show');
  document.getElementById('formFields').classList.remove('hide');
});

/* ============================================================
   MISC
============================================================ */
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('siteHeader').insertAdjacentHTML; // no-op guard
