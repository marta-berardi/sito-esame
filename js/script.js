// ================= PRELOADER LIQUIDO =================
document.documentElement.classList.add('is-loading');

const preloaderEl  = document.getElementById('preloader');
const liquidFillEl = document.getElementById('liquidFill');
const percentEl    = document.getElementById('loaderPercent');

const GLASS_TOP    = 20;   // y del bordo superiore del bicchiere (viewBox)
const GLASS_BOTTOM = 260;  // y di partenza del liquido (fuori dal bicchiere)
const GLASS_WIDTH  = 200;

let loaderProgress = 0;     // 0 -> 100
let waveTime        = 0;
let pageFullyLoaded = false;
let loaderDone       = false;

window.addEventListener('load', () => { pageFullyLoaded = true; });

// disegna il bordo superiore del liquido come un'onda (piccola sinusoide)
function buildWavePath(fillY) {
  const amplitude  = 4;
  const wavelength = 55;
  let d = `M0 ${fillY.toFixed(1)}`;
  for (let x = 0; x <= GLASS_WIDTH; x += 10) {
    const y = fillY + Math.sin((x / wavelength) * Math.PI * 2 + waveTime) * amplitude;
    d += ` L${x} ${y.toFixed(1)}`;
  }
  d += ` L${GLASS_WIDTH} ${GLASS_BOTTOM} L0 ${GLASS_BOTTOM} Z`;
  return d;
}

function preloaderTick() {
  if (loaderDone) return;

  // sale veloce fino al 90%, poi aspetta il reale caricamento della pagina
  if (loaderProgress < 90) {
    loaderProgress += (90 - loaderProgress) * 0.02 + 0.15;
  } else if (pageFullyLoaded) {
    loaderProgress += (100 - loaderProgress) * 0.06 + 0.25;
  }
  loaderProgress = Math.min(loaderProgress, 100);
  waveTime += 0.12;

  const fillY = GLASS_BOTTOM - (loaderProgress / 100) * (GLASS_BOTTOM - GLASS_TOP);
  liquidFillEl.setAttribute('d', buildWavePath(fillY));
  percentEl.textContent = Math.round(loaderProgress);

  if (loaderProgress >= 100) {
    loaderDone = true;
    setTimeout(() => {
      preloaderEl.classList.add('loaded');
      document.documentElement.classList.remove('is-loading');
      window.dispatchEvent(new Event('siteReady'));
      setTimeout(() => preloaderEl.remove(), 700);
    }, 350);
    return;
  }

  requestAnimationFrame(preloaderTick);
}

requestAnimationFrame(preloaderTick);


// COCKTAIL list
const cocktails = [
  {name: "Kir Royale", color: "#7a1818", image: 'assets/img/cocktails/kir-royale.jpg',
   ingredients: ["Champagne o Prosecco 120 ml", "Crème de cassis 15 ml"],
   recipe: "Versa cassis in flute. Aggiungi lentamente lo champagne freddo.",
   garnish: "Mora fresca"},
  
  {name: "Boulevardier", color: "#7f1a1a", image: 'assets/img/cocktails/boulevardier.jpg',
    ingredients: ["Bourbon Whiskey (Rye) 45 ml", "Campari 30 ml", "Vermouth Rosso 30 ml"],
    recipe: "Riempi un tumbler basso con ghiaccio. Versa tutti gli ingredienti e mescola delicatamente.",
    garnish: "Scorza d'arancia o ciliegia"},
  
  {name: "Manhattan", color: "#A0312A", image: 'assets/img/cocktails/manhattan.jpg',
   ingredients: ["Rye Whiskey 60 ml", "Vermouth Rosso 30 ml", "Angostura Bitters 2 dash"],
   recipe: "Mescola in mixing glass con ghiaccio per 30 secondi. Filtra in coppa raffreddata.",
   garnish: "Ciliegia al maraschino"},
 
  {name: "Negroni", color: "#a3150e", image: 'assets/img/cocktails/negroni.avif',
   ingredients: ["Gin 30 ml", "Campari 30 ml", "Vermouth rosso 30 ml"],
   recipe: "Mescola in bicchiere rocks con ghiaccio.",
   garnish: "Scorza d'arancia" },
  
  {name: "Spritz Campari", color: "#cd0606", image: 'assets/img/cocktails/spritz-campari.jpg',
   ingredients: ["Prosecco DOC 90 ml", "Campari 60 ml", "Soda 30 ml"],
   recipe: "Regola 3-2-1. Versa in calice con ghiaccio, mescola delicatamente.",
   garnish: "Fettina d'arancia"},
  
   {name: "Cosmopolitan", color: "#f63f3f", image: 'assets/img/cocktails/cosmopolitan.jpg',
    ingredients: ["Vodka al limone 40 ml", "Triple Sec 15 ml", "Succo di lime 15 ml", "Mirtillo rosso 30 ml"],
    recipe: "Agita tutti gli ingredienti con ghiaccio. Filtra in coppa.",
    garnish: "Scorza di lime flambé"},
 
  {name: "Sex on the Beach", color: "#FF6347", image: 'assets/img/cocktails/sex-on-the-beach.avif',
   ingredients: ["Vodka 40 ml", "Peach Schnapps 20 ml", "Succo arancia 40 ml", "Mirtillo rosso 40 ml"],
   recipe: "Versa tutto in bicchiere alto con ghiaccio. Mescola delicatamente.",
   garnish: "Fettina d'arancia e ciliegia"},
  
  {name: "Clover Club", color: "#ec7a7a", image: 'assets/img/cocktails/cloverclub.webp',
   ingredients: ["Gin 45 ml", "Succo di limone 20 ml", "Sciroppo di lampone 15 ml", "Albume 1"],
   recipe: "Dry shake. Aggiungi ghiaccio e agita. Doppia filtrazione in coppa.",
   garnish: "Lamponi freschi"},

  {name: "Paloma", color: "#f3a0b2", image: 'assets/img/cocktails/paloma.webp',
   ingredients: ["Tequila 50 ml", "Succo pompelmo 100 ml", "Succo lime 15 ml", "Sale", "Soda q.b."],
   recipe: "Versa tutto in bicchiere con ghiaccio. Completa con soda.",
   garnish: "Fettina di pompelmo, sale sul bordo"},

  {name: "Purple Rain", color: "#6A2E8A", image: 'assets/img/cocktails/purple-rain.jpg',
   ingredients: ["Gin 40 ml", "Liquore di violetta 20 ml", "Succo di limone 15 ml", "Acqua tonica q.b."],
   recipe: "Agita i primi tre con ghiaccio. Filtra in bicchiere alto e completa con tonica.",
   garnish: "Violetta fresca o scorza di limone"},

  {name: "Aviation", color: "#856bc8", image: 'assets/img/cocktails/aviation.jpeg',
   ingredients: ["Gin 45 ml", "Maraschino 15 ml", "Crème de violette 7 ml", "Succo di limone 22 ml"],
   recipe: "Agita tutti gli ingredienti con ghiaccio. Filtra in coppa ghiacciata.",
   garnish: "Ciliegia al maraschino"},

  {name: "Blue Moon", color: "#2b71db", image: 'assets/img/cocktails/bluee-moon.jpg',
   ingredients: ["Gin 45 ml", "Crème de violette 22 ml", "Succo di limone 22 ml"],
   recipe: "Agita con ghiaccio, filtra in coppetta.",
   garnish: "Spicchio di limone"},

  {name: "Blue Lagoon", color: "#00BFFF", image: 'assets/img/cocktails/blue-lagoon.jpg',
   ingredients: ["Vodka 40 ml", "Blue Curaçao 20 ml", "Succo di limone 20 ml", "Limonata q.b."],
   recipe: "Versa vodka, curaçao e limone in bicchiere alto con ghiaccio. Completa con limonata.",
   garnish: "Fetta di limone e ciliegia"},

  {name: "Blue Hawaiian", color: "#0accbf", image: 'assets/img/cocktails/blue-hawaii.jpg',
   ingredients: ["Rum bianco 45 ml", "Blue Curaçao 30 ml", "Succo ananas 90 ml", "Crema di cocco 45 ml"],
   recipe: "Frulla tutti gli ingredienti con ghiaccio tritato fino a consistenza cremosa.",
   garnish: "Fettina di ananas e ciliegia"},

  {name: "Mojito", color: "#A8D5A2", image: 'assets/img/cocktails/mojito.jpg',
   ingredients: ["Rum bianco 50 ml", "Succo di lime 25 ml", "Zucchero 2 cucchiaini", "Menta 8-10 foglie", "Acqua frizzante q.b."],
   recipe: "Pesta menta, zucchero e lime. Aggiungi rum e ghiaccio tritato. Completa con acqua frizzante.",
   garnish: "Menta fresca e spicchio di lime"},

  {name: "Last Word", color: "#B5CC7A", image: 'assets/img/cocktails/last-word.jpg',
   ingredients: ["Gin 22 ml", "Maraschino 22 ml", "Green Chartreuse 22 ml", "Succo di lime 22 ml"],
   recipe: "Parti uguali. Agita con ghiaccio, filtra in coppa.",
   garnish: "Scorza di lime"},

  {name: "Midori Sour", color: "#8BC34A", image: 'assets/img/cocktails/midori-sour.jpg',
   ingredients: ["Midori 45 ml", "Succo di limone 30 ml", "Sciroppo semplice 15 ml", "Albume d'uovo 1"],
   recipe: "Dry shake senza ghiaccio. Aggiungi ghiaccio e agita di nuovo. Filtra in bicchiere rocks.",
   garnish: "Ciliegia e fettina di lime"},

  {name: "Green Beast", color: "#6a8f45", image: 'assets/img/cocktails/green-beast.webp',
   ingredients: ["Assenzio 15 ml", "Gin 15 ml", "Sciroppo semplice 20 ml", "Lime 20 ml", "Acqua 60 ml", "Cetriolo"],
   recipe: "Mescola, aggiungi ghiaccio e fettine di cetriolo.",
   garnish: "Fettine di cetriolo"},

  {name: "Gin Basil Smash", color: "#5A8C5A", image: 'assets/img/cocktails/gin-basil-smash.jpg',
   ingredients: ["Gin 40 ml", "Succo di limone 25 ml", "Sciroppo semplice 15 ml", "Basilico 8 foglie"],
   recipe: "Pesta il basilico nello shaker. Aggiungi gli altri ingredienti con ghiaccio. Filtra doppio.",
   garnish: "Foglia di basilico fresca"},

  {name: "Southside", color: "#78A876", image: 'assets/img/cocktails/southside.jpg',
   ingredients: ["Gin 60 ml", "Succo di lime 22 ml", "Sciroppo semplice 15 ml", "Menta 6 foglie"],
   recipe: "Pesta menta con sciroppo. Aggiungi gin e lime, agita. Doppia filtrazione in coppa.",
   garnish: "Foglia di menta"},

  {name: "Hugo", color: "#C8E6C9", image: 'assets/img/cocktails/hugo.jpg',
   ingredients: ["Prosecco 100 ml", "Sciroppo di sambuco 30 ml", "Acqua frizzante 30 ml", "Menta 5-6 foglie"],
   recipe: "Versa il prosecco in calice con ghiaccio. Aggiungi sciroppo e acqua frizzante.",
   garnish: "Menta fresca e fettina di lime"},

  {name: "Moscow Mule", color: "#D4E6C3", image: 'assets/img/cocktails/moscowmule.jpg',
   ingredients: ["Vodka 50 ml", "Succo di lime 15 ml", "Ginger beer 120 ml"],
   recipe: "Versa vodka e lime in tazza di rame con ghiaccio. Completa con ginger beer.",
   garnish: "Menta fresca e rotella di lime"},

  {name: "Dirty Martini", color: "#C8C08A", image: 'assets/img/cocktails/Dirty_martini.webp',
   ingredients: ["Vodka o Gin 60 ml", "Vermouth extra dry 10 ml", "Salamoia olive 15 ml"],
   recipe: "Mescola vodka, vermouth e salamoia con ghiaccio. Filtra in coppa ghiacciata.",
   garnish: "Tre olive verdi infilzate"},

  {name: "Dry Martini", color: "#D4D4B8", image: 'assets/img/cocktails/dry-martini.avif',
   ingredients: ["Gin 60 ml", "Vermouth extra dry 10 ml"],
   recipe: "Mescola 40 giri in mixing glass con ghiaccio abbondante. Filtra in coppa ghiacciata.",
   garnish: "Oliva verde o scorza di limone"},

  {name: "Gimlet", color: "#e3ebda", image: 'assets/img/cocktails/gimlet.jpg',
   ingredients: ["Gin 60 ml", "Succo di lime 22 ml", "Sciroppo semplice 10 ml"],
   recipe: "Agita tutti gli ingredienti con ghiaccio. Filtra in coppa.",
   garnish: "Rotella di lime"},

  {name: "Tom Collins", color: "#E8F5E9",  image: 'assets/img/cocktails/tom-collins.jpg',
   ingredients: ["Gin 45 ml", "Succo di limone 30 ml", "Sciroppo semplice 15 ml", "Acqua frizzante q.b."],
   recipe: "Agita gin, limone e sciroppo. Filtra in bicchiere alto con ghiaccio. Completa con acqua frizzante.",
   garnish: "Fettina di limone e ciliegia"},

  {name: "White Russian", color: "#F5F5DC", image: 'assets/img/cocktails/white-russian.jpeg',
   ingredients: ["Vodka 50 ml", "Kahlúa 25 ml", "Panna liquida 25 ml"],
   recipe: "Versa vodka e Kahlúa in rocks con ghiaccio. Aggiungi la panna a filo in superficie.",
   garnish: "Niente o chicco di caffè"},

  {name: "French 75", color: "#FFFACD", image: 'assets/img/cocktails/french-75.jpg',
   ingredients: ["Gin 30 ml", "Succo di limone 15 ml", "Sciroppo semplice 10 ml", "Champagne 90 ml"],
   recipe: "Agita gin, limone e sciroppo. Filtra in flute. Completa con champagne.",
   garnish: "Scorza di limone"},

  {name: "Daiquiri", color: "#fdf4a1", image: 'assets/img/cocktails/daiquiri.jpg',
   ingredients: ["Rum bianco 60 ml", "Succo di lime 30 ml", "Sciroppo semplice 15 ml"],
   recipe: "Agita vigorosamente con ghiaccio tritato. Filtra in coppa.",
   garnish: "Rotella di lime"},

  {name: "Margarita", color: "#F0E68C", image: 'assets/img/cocktails/margarita.webp',
   ingredients: ["Tequila bianca 50 ml", "Triple Sec 20 ml", "Succo di lime 25 ml"],
   recipe: "Agita con ghiaccio. Filtra in calice con bordo di sale.",
   garnish: "Sale sul bordo e rotella di lime"},
  
  {name: "Penicillin", color: "#dad65f", image: 'assets/img/cocktails/penicillin.jpeg',
   ingredients: ["Scotch Blended 45 ml", "Scotch Torbato 7 ml", "Succo limone 22 ml", "Sciroppo miele-zenzero 22 ml"],
   recipe: "Agita blended, limone e sciroppo. Filtra in rocks. Versa il torbato in superficie.",
   garnish: "Zenzero candito"},

  {name: "Bee's Knees", color: "#FFD700", image: 'assets/img/cocktails/bees-knees.avif',
   ingredients: ["Gin 60 ml", "Succo di limone 22 ml", "Sciroppo di miele 22 ml"],
   recipe: "Agita con ghiaccio. Filtra in coppa ghiacciata.",
   garnish: "Scorza di limone"},
  
  {name: "Tequila Sunrise", color: "#ffae01", image: 'assets/img/cocktails/tequila-sunrise.webp',
   ingredients: ["Tequila 45 ml", "Succo d'arancia 90 ml", "Granatina 15 ml"],
   recipe: "Versa tequila e succo in bicchiere alto con ghiaccio. Aggiungi la granatina lentamente.",
   garnish: "Fettina d'arancia e ciliegia"},
  
  {name: "Spritz Aperol", color: "#f86706", image: 'assets/img/cocktails/spritz-aperol.jpg',
   ingredients: ["Prosecco DOC 90 ml", "Aperol 60 ml", "Soda 30 ml"],
   recipe: "Regola 3-2-1. Versa in calice con ghiaccio, mescola delicatamente.",
   garnish: "Fettina d'arancia"},

  {name: "Garibaldi", color: "#ff8800", image: 'assets/img/cocktails/garibaldi.jpg',
   ingredients: ["Campari 50 ml", "Succo d'arancia fresco 150 ml"],
   recipe: "Spremi l'arancia e frulla per renderla fluffy. Versa Campari in bicchiere con ghiaccio, aggiungi il succo.",
   garnish: "Fettina d'arancia"},

  {name: "Singapore Sling", color: "#f19022", image: 'assets/img/cocktails/singapore-sling.jpeg',
   ingredients: ["Gin 30 ml", "Cherry Heering 15 ml", "Cointreau 7 ml", "Succo ananas 120 ml", "Lime 15 ml", "Granatina 10 ml"],
   recipe: "Agita tutti gli ingredienti con ghiaccio. Filtra in bicchiere alto.",
   garnish: "Ananas, ciliegia e ombrellino"},

  {name: "Old Fashioned", color: "#e0871b", image: 'assets/img/cocktails/old-fashioned.webp',
   ingredients: ["Bourbon 60 ml", "Zucchero di canna 1 cucchiaino", "Angostura bitters 2 dash"],
   recipe: "Sciogli lo zucchero con bitters nel bicchiere. Aggiungi bourbon e ghiaccio.",
   garnish: "Scorza d'arancia e ciliegia"},

  {name: "Zombie", color: "#934106", image: 'assets/img/cocktails/zombie.jpg',
   ingredients: ["Rum bianco 45 ml", "Rum scuro 45 ml", "Rum 151° 15 ml", "Lime 15 ml", "Pompelmo 22 ml", "Falernum 15 ml"],
   recipe: "Agita tutto con ghiaccio. Filtra in bicchiere alto con ghiaccio tritato.",
   garnish: "Menta, lime e ciliegia"},

  {name: "Dark 'n' Stormy", color: "#80490a", image: 'assets/img/cocktails/dark-and-stormy.png',
   ingredients: ["Rum scuro 60 ml", "Ginger beer 120 ml", "Succo di lime 15 ml"],
   recipe: "Versa ginger beer in bicchiere con ghiaccio. Fai galleggiare il rum versandolo sopra lentamente.",
   garnish: "Rotella di lime"}
];


//cameriere
const waiterEl = document.querySelector('.waiter-wrap');
const waiterImg = document.querySelector('.waiter-img');
let waiterFloatStarted = false;

function checkSlide() {
  const triggerPosition = window.scrollY + (window.innerHeight / 2);

  if (waiterEl.offsetTop < triggerPosition) {
    waiterEl.classList.add('active');

    if (!waiterFloatStarted) {
      waiterFloatStarted = true;
      gsap.to(waiterImg, {
        y: -18,
        duration: 2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.2
      });
    }
  } else {
    waiterEl.classList.remove('active');
  }
}

window.addEventListener('scroll', checkSlide);
window.addEventListener('siteReady', checkSlide);


if (typeof SplitText !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger);

  const colourSplit = new SplitText("#colour-word", { type: "chars" });
  const palette = ["#E07A5F", "#ff8400ff", "#eecf07ff", "#64c25dff", "#1eafd0ff", "#7d1db8ff"];

  colourSplit.chars.forEach((char, i) => {
    char.style.color = palette[i % palette.length];
  });

  // animazione di entrata, lettera per lettera (parte quando il preloader ha finito)
  window.addEventListener('siteReady', () => {
    gsap.from(colourSplit.chars, {
      y: 30,
      opacity: 0,
      rotation: 6,
      duration: 0.6,
      ease: "back.out(1.7)",
      stagger: 0.06,
      delay: 0.2
    });
  });
} else {
  console.warn("SplitText non caricato: animazione su 'colour' saltata.");
  gsap.registerPlugin(ScrollTrigger);
}
//macchina da scrivere
const typewriterEl = document.getElementById('typewriter-text');
const message      = "Every colour has a different taste";
const SPEED        = 80;
let charIndex      = 0;
let isDeleting     = false;

function typeEffect() {
  typewriterEl.textContent = message.slice(0, charIndex);

  if (!isDeleting) {
    charIndex++;
    if (charIndex > message.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    charIndex--;
    if (charIndex < 0) {
      isDeleting = false;
      charIndex = 0;
      setTimeout(typeEffect, 500);
      return;
    }
  }

  setTimeout(typeEffect, isDeleting ? SPEED / 2 : SPEED);
}

typeEffect();


//pannello cocktail
const track = document.getElementById('stripTrack');

cocktails.forEach((c, i) => {
  const item = document.createElement('div');
  item.className = 'strip-item';

  const colorCol = document.createElement('div');
  colorCol.className = 'strip-color-col';
  colorCol.style.background = c.color;
  colorCol.innerHTML = `<span class="strip-name">${c.name}</span>`;

  // Pannello dettaglio
  const detail = document.createElement('div');
  detail.className = 'strip-detail';
  detail.style.background = c.color;

  const ingList = c.ingredients
    .map(ing => `<li>${ing}</li>`)
    .join('');

  detail.innerHTML = `
    <div class="detail-image-wrap"><img src="${c.image}" alt="${c.name}"></div>
    <div class="detail-label">Ingredienti</div>
    <ul class="detail-ingredients">${ingList}</ul>
    <div class="detail-label">Come si prepara</div>
    <p class="detail-recipe">${c.recipe}</p>
    <p class="detail-garnish">* ${c.garnish}</p>
  `;

  item.appendChild(colorCol);
  item.appendChild(detail);
  track.appendChild(item);

  item.addEventListener('click', toggleOpen);
});

// Animazione "Choose it": titolo lettera per lettera + elenco cocktail entrano allo scroll
if (typeof SplitText !== "undefined") {
  const chooseSplit = new SplitText(".choose-title", { type: "chars" });

 // Entrata iniziale (quando scrolli fino al titolo)
const chooseTl = gsap.timeline({
  scrollTrigger: {
    trigger: "#choose-it",
    start: "top 75%",
  }
});

chooseTl.from(chooseSplit.chars, {
  y: 60,
  opacity: 0,
  rotation: 8,
  duration: 0.6,
  ease: "back.out(1.7)",
  stagger: 0.04
})
// Appena finita l'entrata, parte il loop dell'onda
.to(chooseSplit.chars, {
  y: -9,
  duration: 0.5,
  ease: "power1.inOut",
  stagger: {
    each: 0.08,
    repeat: -1,
    yoyo: true
  }
});
} else {
  gsap.from(".choose-title", {
    scrollTrigger: {
      trigger: "#choose-it",
      start: "top 75%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });
}

gsap.from(".strip-item", {
  scrollTrigger: {
    trigger: "#stripWrapper",
    start: "top 80%",
  },
  opacity: 0,
  y: 40,
  duration: 0.7,
  ease: "power2.out",
  stagger: 0.04
});

function toggleOpen() {
  const allStrips = document.querySelectorAll('.strip-item');

  allStrips.forEach(strip => {
    if (strip !== this) {
      strip.classList.remove('open');
    }
  });

  this.classList.toggle('open');
}

//spostamento pannello cocktail con drag
const slider = document.getElementById('stripWrapper');
let isMouseDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isMouseDown = true;
  slider.classList.add('active');
  startX     = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
  isMouseDown = false;
  slider.classList.remove('active');
});

slider.addEventListener('mouseup', () => {
  isMouseDown = false;
  slider.classList.remove('active');
});

slider.addEventListener('mousemove', (e) => {
  if (!isMouseDown) return;
  e.preventDefault();
  const x    = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});

// da scroll verticale in orizzontale
slider.addEventListener('wheel', (e) => {
  e.preventDefault();
  slider.scrollLeft += e.deltaY + e.deltaX;
}, { passive: false });