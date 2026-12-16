// ===== DATA =====
const months = [
  { name:"ЯНВАРЬ",   short:"ЯНВ", sub:"Горячий шоколад в снегопад",
    pos:{x:14,y:82},
    mem:[{d:4,t:"Первый снег. Горячий шоколад у окна."},{d:10,t:"Долгая прогулка. Ты смеялась."},{d:17,t:"Фильм и плед."},{d:25,t:"Маленький сюрприз."}] },
  { name:"ФЕВРАЛЬ",  short:"ФЕВ", sub:"14 февраля, помнишь?)",
    pos:{x:22,y:70},
    mem:[{d:14,t:"День, который я не забуду."},{d:22,t:"Мороз и одна варежка на двоих."}] },
  { name:"МАРТ",     short:"МАР", sub:"Когда всё начинает просыпаться",
    pos:{x:30,y:58},
    mem:[{d:8,t:"Цветы для тебя."},{d:20,t:"Первый весенний день."}] },
  { name:"АПРЕЛЬ",   short:"АПР", sub:"Дожди и разговоры до утра",
    pos:{x:38,y:50},
    mem:[{d:12,t:"Под зонтом было тесно и уютно."}] },
  { name:"МАЙ",      short:"МАЙ", sub:"Цветение и долгие прогулки",
    pos:{x:48,y:44},
    mem:[{d:1,t:"Праздник весны."},{d:19,t:"Пикник на траве."}] },
  { name:"ИЮНЬ",     short:"ИЮН", sub:"Белые ночи и наши секреты",
    pos:{x:56,y:38},
    mem:[{d:15,t:"Самый длинный день. Мы не спали."}] },
  { name:"ИЮЛЬ",     short:"ИЮЛ", sub:"Самые солнечные дни",
    pos:{x:64,y:32},
    mem:[{d:7,t:"Жара и мороженое."},{d:28,t:"Звёзды и ты рядом."}] },
  { name:"АВГУСТ",   short:"АВГ", sub:"Последние тёплые вечера",
    pos:{x:72,y:28},
    mem:[{d:20,t:"Закат, который хотелось остановить."}] },
  { name:"СЕНТЯБРЬ", short:"СЕН", sub:"Золото и новые страницы",
    pos:{x:79,y:24},
    mem:[{d:1,t:"Новое начало. С тобой."}] },
  { name:"ОКТЯБРЬ",  short:"ОКТ", sub:"Уют и пледы",
    pos:{x:85,y:20},
    mem:[{d:15,t:"Дождь снаружи — тепло внутри."}] },
  { name:"НОЯБРЬ",   short:"НОЯ", sub:"Серые дни и яркие моменты",
    pos:{x:90,y:16},
    mem:[{d:10,t:"Даже в пасмурный день рядом с тобой светло."}] },
  { name:"ДЕКАБРЬ",  short:"ДЕК", sub:"Теперь очень снежные вайбы",
    pos:{x:94,y:12},
    mem:[{d:20,t:"Гирлянды и мандарины."},{d:31,t:"Последний день года. И целое будущее."}] }
];

// ===== STATE =====
let opened = JSON.parse(localStorage.getItem("ny26_opened") || "[]");
let cur = 0;

// ===== HELPERS =====
const $ = id => document.getElementById(id);
const screens = ["title","map","chapter","month","letter"];
function show(name) {
  screens.forEach(s => $("screen-"+s).classList.toggle("active", s===name));
}

// ===== SNOW =====
function snow(n=50) {
  const b = $("snow"); b.innerHTML = "";
  for (let i=0;i<n;i++) {
    const f = document.createElement("div");
    f.className = "snowflake"; f.textContent = "❄";
    f.style.left = Math.random()*100+"%";
    f.style.fontSize = (.4+Math.random()*1)+"rem";
    f.style.opacity = .25+Math.random()*.5;
    f.style.animationDuration = (8+Math.random()*14)+"s";
    f.style.animationDelay = Math.random()*10+"s";
    b.appendChild(f);
  }
}

// ===== BUILD MAP DECOR =====
function buildMapDecor() {
  // Path dots (жёлтая дорожка как на скринах)
  const path = $("path-dots");
  path.innerHTML = "";
  // приблизительные точки вдоль пути сундуков
  const pathPts = [
    [12,85],[16,80],[20,75],[24,68],[28,62],[32,56],[36,52],[42,47],
    [48,43],[54,39],[60,35],[66,31],[72,27],[78,23],[84,19],[90,15],[95,12]
  ];
  pathPts.forEach(([x,y]) => {
    const d = document.createElement("div");
    d.className = "path-dot";
    d.style.left = x+"%"; d.style.top = y+"%";
    path.appendChild(d);
  });

  // Trees (много ёлок как на скринах)
  const trees = $("trees");
  trees.innerHTML = "";
  const treePos = [
    [8,20],[18,15],[25,28],[5,45],[15,55],[35,18],[45,12],[55,20],
    [65,15],[75,45],[82,55],[88,40],[70,65],[50,75],[40,68],[20,40],
    [60,50],[85,70],[10,70],[30,35],[48,60],[92,28],[6,30]
  ];
  treePos.forEach(([x,y]) => {
    const t = document.createElement("div");
    t.className = "tree";
    t.textContent = "🌲";
    t.style.left = x+"%"; t.style.top = y+"%";
    t.style.fontSize = (1.3 + Math.random()*0.8) + "rem";
    trees.appendChild(t);
  });

  // Lamps along path
  const lamps = $("lamps");
  lamps.innerHTML = "";
  const lampPos = [[18,78],[28,64],[40,50],[52,40],[65,30],[80,22],[90,14]];
  lampPos.forEach(([x,y]) => {
    const l = document.createElement("div");
    l.className = "lamp";
    l.textContent = "💡";
    l.style.left = x+"%"; l.style.top = y+"%";
    lamps.appendChild(l);
  });
}

// ===== CHESTS =====
function buildChests() {
  const layer = $("chests");
  layer.innerHTML = "";
  months.forEach((m,i) => {
    const el = document.createElement("div");
    el.className = "chest";
    el.style.left = m.pos.x+"%";
    el.style.top  = m.pos.y+"%";

    const isOpen = opened.includes(i);
    const canOpen = i===0 || opened.includes(i-1) || isOpen;

    if (isOpen) el.classList.add("opened");
    else if (canOpen) el.classList.add("avail");
    else el.classList.add("locked");

    el.innerHTML = `<div class="chest-ico">${isOpen?"📦":"🎁"}</div>
                    <div class="chest-lbl">${m.short}</div>`;

    if (canOpen) el.onclick = () => openChapter(i);
    layer.appendChild(el);
  });

  $("opened-count").textContent = opened.length;

  // move players
  const last = opened.length ? opened[opened.length-1] : 0;
  const p = months[last].pos;
  const pl = $("map-players");
  pl.style.left = (p.x - 4) + "%";
  pl.style.top  = (p.y - 6) + "%";
}

// ===== CHAPTER =====
function openChapter(i) {
  cur = i;
  const m = months[i];
  $("ch-num").textContent = i+1;
  $("ch-title").textContent = m.name;
  $("ch-sub").textContent = m.sub;
  show("chapter");
}

// ===== CALENDAR =====
function openCal() {
  const m = months[cur];
  $("cal-name").innerHTML = m.name + " <small>2026</small>";
  $("cal-sub").textContent = m.sub;

  const grid = $("cal-grid");
  grid.innerHTML = "";
  ["ПН","ВТ","СР","ЧТ","ПТ","СБ","ВС"].forEach(d => {
    const e = document.createElement("div");
    e.className = "dn"; e.textContent = d;
    grid.appendChild(e);
  });

  const days = [31,28,31,30,31,30,31,31,30,31,30,31][cur];
  const offset = (cur*3 + 2) % 7;
  for (let i=0;i<offset;i++) {
    const e = document.createElement("div");
    e.className = "day empty";
    grid.appendChild(e);
  }

  const memDays = m.mem.map(x => x.d);
  for (let d=1; d<=days; d++) {
    const e = document.createElement("div");
    e.className = "day";
    e.textContent = d;
    if (memDays.includes(d)) {
      e.classList.add("mem");
      e.onclick = () => showMem(d);
    }
    grid.appendChild(e);
  }

  $("cal-prog").textContent = m.mem.length + " воспоминаний";

  if (!opened.includes(cur)) {
    opened.push(cur);
    localStorage.setItem("ny26_opened", JSON.stringify(opened));
  }
  show("month");
}

function showMem(day) {
  const m = months[cur];
  const mem = m.mem.find(x => x.d === day);
  if (!mem) return;
  $("p-date").textContent = day + " " + m.name.toLowerCase();
  $("p-txt").textContent = mem.t;
  $("popup").classList.remove("hide");
}

// ===== EVENTS =====
$("btn-start").onclick = () => {
  buildMapDecor();
  buildChests();
  show("map");
};
$("btn-back").onclick = () => { buildChests(); show("map"); };
$("btn-open").onclick = openCal;
$("btn-x").onclick = () => { buildChests(); show("map"); };
$("btn-map2").onclick = () => {
  buildChests();
  if (opened.length >= 12) show("letter");
  else show("map");
};
$("btn-pclose").onclick = () => $("popup").classList.add("hide");
$("btn-again").onclick = () => {
  opened = [];
  localStorage.removeItem("ny26_opened");
  show("title");
};

// ===== INIT =====
snow(55);
