'use strict';
// pH-labbet: rödkålssaft as an indicator, acid or base, neutralising, and a quiz. Lgr22 KE.7-9.1.2 (pH-mätning).
const STUFF = [
  ['Citronsaft', '🍋', 2, 'Citronsyra gör citronen sur.'], ['Ättika', '🫙', 3, 'Ättiksyra – det som gör inlagd gurka sur.'],
  ['Cola', '🥤', 3, 'Fosforsyra och kolsyra. Därför är läsk dåligt för tänderna.'], ['Apelsinjuice', '🍊', 4, 'Svagt sur av citronsyra och C-vitamin.'],
  ['Mjölk', '🥛', 6.5, 'Nästan neutral, svagt sur.'], ['Kranvatten', '💧', 7, 'Rent vatten är neutralt: pH 7.'],
  ['Bakpulver', '🧁', 8.5, 'Natriumvätekarbonat är svagt basiskt.'], ['Tvål', '🧼', 10, 'Tvål är basisk – därför känns den hal.'],
  ['Avloppsrens', '☠️', 14, 'Natriumhydroxid: starkt basiskt och frätande. Aldrig utan skyddsglasögon!'],
];
// rödkålssaft's colour at a pH
function colourOf(ph) { const c = [[1, '#d6204e'], [3, '#e0457b'], [4, '#c04b9b'], [5.5, '#8e4fb3'], [7, '#6a5acd'], [8, '#3d6fd1'], [9.5, '#2a9d8f'], [11.5, '#5cb85c'], [13, '#e8d44d']];
  let best = c[0]; for (const x of c) if (Math.abs(x[0] - ph) < Math.abs(best[0] - ph)) best = x; return best[1]; }
const word = (ph) => (ph < 6.5 ? 'sur' : ph > 7.5 ? 'basisk' : 'neutral');
const BANK = [
  ['Vad betyder pH 7?', 'Neutralt – varken surt eller basiskt', 'Mycket surt', 'Mycket basiskt', 'Att det är vatten', 'pH-skalan går från 0 till 14. Under 7 är surt, 7 är neutralt, över 7 är basiskt.'],
  ['Vad har lägst pH?', 'Citronsaft', 'Mjölk', 'Tvål', 'Kranvatten', 'Citronsaft har pH ungefär 2 – den är sur.'],
  ['Vad är en indikator?', 'Ett ämne som byter färg beroende på pH', 'En sorts syra', 'Ett mätinstrument för temperatur', 'En sorts bas', 'Rödkålssaft, BTB och lackmus är indikatorer.'],
  ['Vad händer när en syra och en bas blandas i rätt mängd?', 'De neutraliserar varandra – det blir salt och vatten', 'Det blir starkare syra', 'Det exploderar alltid', 'Ingenting', 'HCl + NaOH → NaCl + H₂O. Saltsyra och natriumhydroxid blir koksalt och vatten.'],
  ['Vilket ämne är basiskt?', 'Tvål', 'Ättika', 'Cola', 'Apelsinjuice', 'Tvål har pH runt 10.'],
  ['Varför ska man ha skyddsglasögon med avloppsrens?', 'Den är starkt basisk och frätande', 'Den är radioaktiv', 'Den luktar illa', 'Den är brandfarlig', 'Natriumhydroxid fräter sönder hud och ögon – lika farligt som stark syra.'],
  ['pH sjunker från 5 till 4. Vad har hänt?', 'Lösningen har blivit surare – ungefär tio gånger', 'Den har blivit mer basisk', 'Den har blivit neutral', 'Ingenting märkbart', 'pH-skalan är logaritmisk: ett steg = tio gånger surare eller basiskare.'],
  ['Vilken färg får rödkålssaft i något mycket surt?', 'Röd', 'Grön', 'Gul', 'Blå', 'Rödkål blir röd i surt, lila/blå runt neutralt och grön–gul i basiskt.'],
  ['Varför är läsk dåligt för tänderna?', 'Den är sur och löser upp tandemaljen', 'Den är basisk', 'Den är för kall', 'Den innehåller salt', 'Cola har pH runt 3. Syran fräter på emaljen – särskilt om man smuttar ofta.'],
  ['Vad mäter man med pH-papper?', 'Hur surt eller basiskt något är', 'Hur varmt något är', 'Hur mycket socker det finns', 'Hur tungt något är', 'Pappret är indränkt med indikator och byter färg.'],
  ['Vilket ämne är nästan neutralt?', 'Mjölk', 'Avloppsrens', 'Citronsaft', 'Ättika', 'Mjölk har pH runt 6,5 – nästan neutral.'],
  ['Hur kan man göra en syra mindre sur?', 'Tillsätta en bas – eller späda med vatten', 'Tillsätta mer syra', 'Värma den', 'Skaka den', 'En bas neutraliserar. Vatten späder ut, så pH närmar sig 7.'],
];

const G = game({ id: 'phlabbet', stations: [
  { id: 'test', max: STUFF.length, start: startTest },
  { id: 'sort', max: STUFF.length, start: startSort },
  { id: 'neutral', max: 3, start: startNeutral },
  { id: 'quiz', bank: BANK, n: 8 },
] });
const { feedback, finish, choices, tone } = G;

// 1. test every substance
function startTest() {
  const tested = new Set(); $('liquid').setAttribute('fill', '#6a5acd'); $('ph-big').textContent = 'pH 7'; $('ph-word').textContent = 'rödkålssaft'; $('scale').innerHTML = ''; $('test-fb').textContent = '';
  const box = $('things'); box.innerHTML = '';
  for (const [name, em, ph, note] of STUFF) {
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<span>${em}</span>${name}`;
    b.onclick = () => {
      const drop = $('drop'); drop.setAttribute('cy', '-20'); requestAnimationFrame(() => { drop.setAttribute('cy', '90'); });
      tone(500 + ph * 40, 0.12, 0.15);
      setTimeout(() => { $('liquid').setAttribute('fill', colourOf(ph)); $('ph-big').textContent = `pH ${fmt(ph, ph % 1 ? 1 : 0)}`; $('ph-word').textContent = `${name}: ${word(ph)}`; drop.setAttribute('cy', '-20');
        feedback($('test-fb'), true, `${em} ${note}`);
        if (!tested.has(name)) { tested.add(name); b.classList.add('tested'); const m = document.createElement('span'); m.textContent = em; m.style.left = `${(ph / 14) * 100}%`; $('scale').append(m); }
        if (tested.size === STUFF.length) setTimeout(() => finish('test', tested.size, STUFF.length, $('things'), 'ämnen testade – nu kan du pH-skalan! Prova <b>Sur eller basisk?</b>'), 1200);
      }, 500);
    };
    box.append(b);
  }
}

// 2. guess acid, neutral or base, then see the pH
function startSort() {
  const order = shuffle(STUFF); let i = 0; let got = 0;
  const show = () => {
    const [name, em, ph, note] = order[i]; $('sort-count').textContent = `${i + 1}/${order.length}`; $('sort-q').innerHTML = `${em} <b>${name}</b> – sur, neutral eller basisk?`; $('sort-fb').textContent = '';
    const answer = word(ph) === 'sur' ? 'Sur (pH under 7)' : word(ph) === 'neutral' ? 'Neutral (pH 7)' : 'Basisk (pH över 7)';
    const all = ['Sur (pH under 7)', 'Neutral (pH 7)', 'Basisk (pH över 7)'];
    choices($('sort-choices'), [answer, ...all.filter((a) => a !== answer)], (first) => {
      if (first) got++; feedback($('sort-fb'), true, `Rätt – pH ${fmt(ph, ph % 1 ? 1 : 0)}. ${note}`);
      setTimeout(() => { i++; if (i < order.length) show(); else { $('sort-q').textContent = ''; $('sort-fb').textContent = ''; finish('sort', got, order.length, $('sort-choices'), 'rätt på första försöket.'); } }, 2200);
    }, () => feedback($('sort-fb'), false, 'Inte riktigt – tänk på hur det smakar eller känns. Prova igen!'));
  };
  show();
}

// 3. neutralise an acid with a base; the pH jumps near the point where they cancel out
function startNeutral() {
  let round = 0; let total = 0; let acid; let base; let drops;
  const phOf = () => { const x = (base - acid) / 10; if (Math.abs(x) < 1e-9) return 7; return Math.max(1, Math.min(13, 7 + Math.sign(x) * 2.5 * Math.log10(1 + Math.abs(x) * 40))); };
  const draw = () => { const ph = phOf(); $('liquid2').setAttribute('fill', colourOf(ph)); $('ph2-big').textContent = `pH ${fmt(ph, 1)}`; $('ph2-word').textContent = word(ph); $('drops').textContent = `${drops} droppar`; };
  const newRound = () => { acid = 60 + 10 * Math.floor(Math.random() * 9); base = 0; drops = 0; $('neu-count').textContent = `${round + 1}/3`; $('neu-fb').textContent = ''; draw(); setButtons(true); };
  const setButtons = (on) => ['base-big', 'base-small', 'acid-small'].forEach((b) => { $(b).disabled = !on; });
  const add = (n) => { base += n; drops++; tone(400 + phOf() * 50, 0.1, 0.1); draw(); const ph = phOf();
    if (ph >= 6.5 && ph <= 7.5) {
      const s = drops <= acid / 10 + 2 ? 3 : drops <= acid / 10 + 6 ? 2 : 1; total += s; setButtons(false);
      feedback($('neu-fb'), true, `Neutralt! ${'⭐'.repeat(s)} på ${drops} droppar. Syra + bas → salt + vatten (HCl + NaOH → NaCl + H₂O).`);
      setTimeout(() => { round++; if (round < 3) newRound(); else finish('neutral', Math.round(total / 3), 3, $('neu-fb'), 'i snitt – syran är neutraliserad!'); }, 2600);
    } else if (ph > 7.5) $('neu-fb').innerHTML = 'Hoppsan – för mycket bas, nu är det <b>basiskt</b>. Droppa lite syra.';
    else $('neu-fb').innerHTML = ph > 4 ? 'Nära! Färgen börjar slå om – ta små droppar nu.' : 'Fortfarande surt. Fortsätt droppa bas.'; };
  $('base-big').onclick = () => add(10); $('base-small').onclick = () => add(2); $('acid-small').onclick = () => add(-2);
  newRound();
}

