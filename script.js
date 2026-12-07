/* =====================================================================
   الحمد للموبيليا — منطق الموقع الكامل (script.js)
   Vanilla JS بلا أي مكتبات. البيانات في data.js (CATS / WOODS / FINISHES).
   ===================================================================== */
'use strict';

/* ---------- ثوابت ومساعدات ---------- */
var PHONE = '201029660311';
var PLACEHOLDER = 'placeholder.jpg';
var STYLE_L = {modern:'مودرن', neo:'نيوكلاسيك', classic:'كلاسيك', mix:'مزيج مودرن ونيوكلاسيك'};
var MAT_L = {zan:'خشب زان', mdf:'MDF', metal:'معدن', marble:'رخام', glass:'زجاج', veneer:'قشرة طبيعية', contre:'كونتر', steel:'ستانلس ستيل', alum:'ألومنيوم'};
var CAT_ICON = {salons:'i-sofa', bedrooms:'i-bed', kids:'i-kids', dining:'i-dining', corners:'i-corner', dressing:'i-wardrobe', tv:'i-tv', buffet:'i-buffet', offices:'i-desk', shoes:'i-shoe'};
var CAT_TAG = {salons:'أنتريهات وطقم صالونات فخمة', bedrooms:'غرف نوم كاملة على مقاسك', kids:'غرف أطفال عملية ومبهجة', dining:'طقم سفرة يجمع العيلة', corners:'ركنات عائلية واسعة ومريحة', dressing:'دواليب ودريسنج بتفصيل دقيق', tv:'مكتبات ووحدات تي في عصرية', buffet:'بوفيهات ونيش من الخشب الطبيعي', offices:'مكاتب ومكتبات للبيت والشغل', shoes:'جزامات خشب بتصميمات عملية'};
var TILE_WIDE = {salons:1, dining:1};
function $(id){ return document.getElementById(id); }
function waLink(msg){ return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg); }
var GEN = 'أهلاً الحمد للموبيليا، عايز أستفسر عن ';

/* ---------- صورة بديلة تلقائية: أي صورة تفشل تُستبدل بلوحة البراند ---------- */
document.addEventListener('error', function(e){
  var t = e.target;
  if (t && t.tagName === 'IMG' && !t.dataset.fbk) {
    t.dataset.fbk = '1';
    t.src = 'images/' + PLACEHOLDER;
  }
}, true);

/* ---------- روابط واتساب العامة ---------- */
['wa-head','wa-hero','wa-float','wa-drawer'].forEach(function(id){
  var el = $(id); if (el) el.href = waLink('أهلاً الحمد للموبيليا، عايز أستفسر عن منتجاتكم');
});

/* ---------- الهيدر: ظل وانكماش خفيف عند التمرير ---------- */
var head = $('site-head');
window.addEventListener('scroll', function(){
  head.classList.toggle('scrolled', window.scrollY > 12);
}, {passive:true});

/* ---------- قائمة الموبايل (Drawer) ---------- */
var drawer = $('drawer'), ovl = $('ovl'), menuBtn = $('menu-open');
CATS.forEach(function(c){
  var b = document.createElement('button');
  b.className = 'd-cat'; b.type = 'button';
  b.innerHTML = '<svg class="ic"><use href="#' + (CAT_ICON[c.id] || 'i-sofa') + '"/></svg>' + c.name;
  b.addEventListener('click', function(){ closeDrawer(); openCat(c.id); });
  $('drawer-cats').appendChild(b);
});
function openDrawer(){
  drawer.classList.add('open'); ovl.classList.add('on');
  menuBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeDrawer(){
  if (!drawer.classList.contains('open')) return;
  drawer.classList.remove('open'); ovl.classList.remove('on');
  menuBtn.setAttribute('aria-expanded', 'false');
  if (!sheet.classList.contains('open')) document.body.style.overflow = '';
}
menuBtn.addEventListener('click', openDrawer);
$('menu-close').addEventListener('click', closeDrawer);
ovl.addEventListener('click', closeDrawer);
drawer.querySelectorAll('.dlink').forEach(function(a){
  a.addEventListener('click', function(){ closeDrawer(); });
});

/* ---------- نصوص مساعدة للقطع ---------- */
function conceptOf(p, cat){
  if (p.d) return p.d;
  var s = 'قطعة من قسم ' + cat.name;
  if (p.style) s += ' بنمط ' + STYLE_L[p.style];
  s += ' — تتنفذ عندنا تفصيل على مقاس بيتك، بالخامة واللون اللي تختاره، وبخطوط نظيفة وتشطيب متقن يعيش معاك.';
  return s;
}
function subOf(p){
  if(p.kind==='own') return 'من شغلنا الحقيقي — ويتفصّل على مقاسك';
  if(p.kind==='friend') return 'تصميم يتنفذ تفصيل على مقاسك';
  return 'تفصيل على المقاس — خشب طبيعي';
}

/* ---------- بلاطات الأقسام ---------- */
var tiles = $('tiles-grid');
CATS.forEach(function(c){
  var a = document.createElement('a');
  a.className = 'tile' + (TILE_WIDE[c.id] ? ' wide' : ''); a.href = '#sec-' + c.id;
  a.innerHTML = '<img loading="lazy" src="images/' + c.cover + '" alt="قسم ' + c.name + ' في الحمد للموبيليا"><span class="t-veil"></span>' +
    '<span class="t-ic"><svg class="ic"><use href="#' + (CAT_ICON[c.id] || 'i-sofa') + '"/></svg></span>' +
    '<span class="t-meta"><b>' + c.name + '</b><small>' + (CAT_TAG[c.id] || '') + '</small><span class="t-go">تصفح القسم <i>←</i></span></span>';
  tiles.appendChild(a);
});

/* ---------- قسم «من شغلنا» ---------- */
var feat = $('feat-grid');
CATS.forEach(function(c){
  c.prods.forEach(function(p, j){
    if(p.kind !== 'own') return;
    var b = document.createElement('button');
    b.className = 'feat-card';
    b.innerHTML = '<span class="im"><img loading="lazy" src="images/' + p.img + '" alt="' + p.t + ' — من شغل ورشة الحمد للموبيليا"></span><span class="tx"><span class="badge">من شغلنا</span><h3>' + p.t + '</h3><p>' + (p.d || '') + '</p></span>';
    b.addEventListener('click', function(){ openSheet(c, j); });
    feat.appendChild(b);
  });
});

/* ---------- بناء الكتالوج ---------- */
var main = $('catalog');
CATS.forEach(function(c, i){
  var sec = document.createElement('section');
  sec.className = 'block'; sec.id = 'sec-' + c.id; sec.style.paddingTop = '34px';
  var grid = c.prods.map(function(p, j){
    return '<button class="card" data-c="' + i + '" data-p="' + j + '" data-style="' + (p.style || '') + '" data-mats="' + (p.mats || []).join(',') + '"><span class="im"><img loading="lazy" src="images/' + p.img + '" alt="' + p.t + ' — من قسم ' + c.name + '">' +
      (p.img2 ? '<span class="mv-badge">مناظر متعددة</span>' : '') + (p.style ? '<span class="style-tag">' + STYLE_L[p.style] + '</span>' : '') +
      '</span><span class="tx">' +
      (p.kind==='own' ? '<span class="badge">من شغلنا</span>' : '') +
      '<h3>' + p.t + '</h3><p class="sub">' + subOf(p) + '</p><span class="go">اطلبها واتساب</span></span></button>';
  }).join('');
  sec.innerHTML = '<div class="wrap"><div class="sec-head"><span class="no">( + )</span><h2>' + c.name + '</h2><span class="rule"></span></div><div class="grid">' + grid + '</div></div>';
  main.appendChild(sec);
});
main.addEventListener('click', function(e){
  var card = e.target.closest('.card');
  if(card) openSheet(CATS[+card.dataset.c], +card.dataset.p);
});

/* ---------- بيان القطعة (Quick View) ---------- */
var sheet = $('sheet'), stageImg = $('stage-img'), dots = $('dots'), cur = null;
function viewsOf(p){ var v = [p.img]; if(p.img2) v.push(p.img2); if(p.img3) v.push(p.img3); if(p.more) v = v.concat(p.more); return v; }
function openSheet(cat, j){
  var p = cat.prods[j];
  cur = { cat: cat, p: p, views: viewsOf(p), view: 0 };
  $('sheet-cat').textContent = cat.name;
  $('sheet-catname').textContent = cat.name;
  $('sheet-title').textContent = p.t;
  $('sheet-desc').textContent = conceptOf(p, cat);
  $('sheet-badge').style.display = p.kind==='own' ? 'inline-block' : 'none';
  $('sheet-wa').href = waLink(GEN + '«' + p.t + '» من قسم ' + cat.name);
  var srow = $('row-style');
  if (p.style) { srow.style.display = 'flex'; $('sheet-style').textContent = STYLE_L[p.style]; } else { srow.style.display = 'none'; }
  var mrow2 = $('row-mats');
  var matNames = (p.mats || []).map(function(m){ return MAT_L[m] || m; }).join('، ');
  if (p.mats && p.mats.length) { mrow2.style.display = 'flex'; $('sheet-mats').textContent = matNames; } else { mrow2.style.display = 'none'; }
  var mo = $('matbox-own'), mg = $('matbox-gen');
  if (p.mats && p.mats.length) { mo.style.display = 'block'; mo.textContent = 'الخامات المذكورة في بيانات هذه القطعة: ' + matNames + ' — وتقدر تطلبها بخامات تانية من قسم الخامات والتشطيبات.'; mg.style.display = 'none'; }
  else { mo.style.display = 'none'; mg.style.display = 'block'; }
  showView(0);
  sheet.classList.add('open');
  document.body.style.overflow = 'hidden';
  sheet.scrollTop = 0;
}
function showView(k){
  cur.view = (k + cur.views.length) % cur.views.length;
  stageImg.src = 'images/' + cur.views[cur.view];
  stageImg.alt = cur.p.t;
  dots.innerHTML = cur.views.map(function(_, i){ return '<i class="' + (i===cur.view?'on':'') + '"></i>'; }).join('');
  var multi = cur.views.length > 1;
  $('v-prev').style.display = multi ? 'block' : 'none';
  $('v-next').style.display = multi ? 'block' : 'none';
}
$('v-prev').addEventListener('click', function(){ showView(cur.view - 1); });
$('v-next').addEventListener('click', function(){ showView(cur.view + 1); });
$('sheet-close').addEventListener('click', closeSheet);
function closeSheet(){ sheet.classList.remove('open'); document.body.style.overflow = ''; closeViewer(); }
var sx = null;
$('stage').addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, {passive:true});
$('stage').addEventListener('touchend', function(e){
  if(sx === null || !cur || cur.views.length < 2) return;
  var dx = e.changedTouches[0].clientX - sx;
  if(Math.abs(dx) > 42) showView(cur.view + (dx < 0 ? 1 : -1));
  sx = null;
}, {passive:true});
stageImg.addEventListener('click', function(){ openViewer(); });

/* ---------- العارض المكبر (زوم وسحب) ---------- */
var viewer = $('viewer'), vimg = $('vimg'), vstage = $('vstage');
var sc = 1, tx = 0, ty = 0, lastDist = 0, lastTap = 0, drag = null;
function applyT(){ vimg.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + sc + ')'; }
function resetT(){ sc = 1; tx = 0; ty = 0; applyT(); }
function openViewer(){
  if(!cur) return;
  vimg.src = 'images/' + cur.views[cur.view];
  vimg.alt = cur.p.t;
  renderVDots();
  var multi = cur.views.length > 1;
  $('vv-prev').style.display = multi ? 'block' : 'none';
  $('vv-next').style.display = multi ? 'block' : 'none';
  resetT();
  viewer.classList.add('open');
}
function renderVDots(){ $('vdots').innerHTML = cur.views.map(function(_, i){ return '<i class="' + (i===cur.view?'on':'') + '"></i>'; }).join(''); }
function closeViewer(){ viewer.classList.remove('open'); }
$('viewer-close').addEventListener('click', closeViewer);
function vNav(d){
  showView(cur.view + d);
  vimg.src = 'images/' + cur.views[cur.view];
  renderVDots();
  resetT();
}
$('vv-prev').addEventListener('click', function(){ vNav(-1); });
$('vv-next').addEventListener('click', function(){ vNav(1); });
vstage.addEventListener('touchstart', function(e){
  if(e.touches.length === 2){ lastDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); drag = null; }
  else if(e.touches.length === 1){ drag = { x: e.touches[0].clientX - tx, y: e.touches[0].clientY - ty, sx: e.touches[0].clientX }; }
}, {passive:true});
vstage.addEventListener('touchmove', function(e){
  if(e.touches.length === 2){
    var d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    if(lastDist) { sc = Math.min(4, Math.max(1, sc * d / lastDist)); applyT(); }
    lastDist = d;
  } else if(e.touches.length === 1 && drag && sc > 1){
    tx = e.touches[0].clientX - drag.x; ty = e.touches[0].clientY - drag.y; applyT();
  }
}, {passive:true});
vstage.addEventListener('touchend', function(e){
  var now = Date.now();
  if(e.touches.length === 0 && drag && sc === 1 && cur && cur.views.length > 1){
    var dx = e.changedTouches[0].clientX - drag.sx;
    if(Math.abs(dx) > 55) vNav(dx < 0 ? 1 : -1);
  }
  if(now - lastTap < 300 && e.touches.length === 0){ if(sc > 1){ resetT(); } else { sc = 2.2; applyT(); } }
  lastTap = now; drag = null; lastDist = 0;
  if(sc <= 1){ tx = 0; ty = 0; applyT(); }
}, {passive:true});
vstage.addEventListener('wheel', function(e){
  e.preventDefault();
  sc = Math.min(4, Math.max(1, sc - Math.sign(e.deltaY) * 0.22));
  if(sc <= 1){ tx = 0; ty = 0; }
  applyT();
}, {passive:false});
$('sheet-zoom').addEventListener('click', openViewer);

/* ---------- شريط الأقسام (Chips) ---------- */
var chipsBox = $('catchips');
CATS.forEach(function(c){
  var b = document.createElement('button');
  b.className = 'chipbtn'; b.type = 'button'; b.textContent = c.name; b.dataset.id = c.id;
  b.addEventListener('click', function(){ if (curCat !== c.id) openCat(c.id); });
  chipsBox.appendChild(b);
});
function markChips(){
  chipsBox.querySelectorAll('.chipbtn').forEach(function(b){
    var on = b.dataset.id === curCat;
    b.classList.toggle('on', on);
    if (on) b.scrollIntoView({block:'nearest', inline:'center'});
  });
}

/* ---------- السحب بين الأقسام ---------- */
var catSwipe = null;
$('catalog').addEventListener('touchstart', function(e){
  catSwipe = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, {passive:true});
$('catalog').addEventListener('touchend', function(e){
  if (!catSwipe || !curCat || sheet.classList.contains('open')) { catSwipe = null; return; }
  var dx = e.changedTouches[0].clientX - catSwipe.x;
  var dy = e.changedTouches[0].clientY - catSwipe.y;
  catSwipe = null;
  if (Math.abs(dx) < 72 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  var idx = -1;
  CATS.forEach(function(c, i){ if (c.id === curCat) idx = i; });
  var nxt = dx < 0 ? idx + 1 : idx - 1;
  if (idx >= 0 && nxt >= 0 && nxt < CATS.length) openCat(CATS[nxt].id);
}, {passive:true});

/* ---------- التنقل بين الصفحة الرئيسية وصفحات الأقسام ---------- */
var curCat = null;
function openCat(id, push) {
  curCat = id;
  document.querySelectorAll('#catalog section').forEach(function(s){ s.classList.toggle('active-sec', s.id === 'sec-' + id); });
  var c = null;
  CATS.forEach(function(x){ if (x.id === id) c = x; });
  if (c) $('catbar-name').textContent = c.name;
  document.body.dataset.view = 'cat';
  markChips();
  if (c) resetFilters(c);
  window.scrollTo(0, 0);
  if (push !== false) history.pushState({cat: id}, '');
}
function closeCat() {
  curCat = null;
  document.body.dataset.view = 'home';
  var t = $('tiles');
  if (t) t.scrollIntoView();
}
document.querySelectorAll('.tile').forEach(function(a){
  a.addEventListener('click', function(e){
    e.preventDefault();
    openCat(a.getAttribute('href').slice(5));
  });
});
$('cat-back').addEventListener('click', function(){
  if (history.state && history.state.cat) history.back(); else closeCat();
});
window.addEventListener('popstate', function(e){
  if (!e.state || !e.state.cat) { if (curCat) closeCat(); }
  else openCat(e.state.cat, false);
});
document.querySelectorAll('a[href^="#"]').forEach(function(a){
  if (a.classList.contains('tile')) return;
  a.addEventListener('click', function(e){
    var href = a.getAttribute('href');
    if (href === '#') return;
    var target = document.querySelector(href);
    if (!target) return;
    if (document.body.dataset.view === 'cat') {
      e.preventDefault();
      curCat = null;
      document.body.dataset.view = 'home';
      history.pushState({}, '');
      setTimeout(function(){ target.scrollIntoView(); }, 30);
    }
  });
});

/* ---------- الفلاتر: النمط والخامة ---------- */
var fStyle = 'all', fMat = 'all';
var stylechips = $('stylechips'), matfilter = $('matfilter');
function resetFilters(cat){
  fStyle = 'all'; fMat = 'all';
  var styles = [], mats = [];
  cat.prods.forEach(function(p){
    if (p.style && styles.indexOf(p.style) < 0) styles.push(p.style);
    (p.mats || []).forEach(function(m){ if (mats.indexOf(m) < 0) mats.push(m); });
  });
  var order = ['modern', 'neo', 'mix', 'classic'];
  styles.sort(function(a, b){ return order.indexOf(a) - order.indexOf(b); });
  stylechips.innerHTML = '';
  var all = document.createElement('button');
  all.className = 'fchip on'; all.type = 'button'; all.textContent = 'الكل'; all.dataset.v = 'all';
  stylechips.appendChild(all);
  styles.forEach(function(s){
    var b = document.createElement('button');
    b.className = 'fchip'; b.type = 'button'; b.textContent = STYLE_L[s]; b.dataset.v = s;
    stylechips.appendChild(b);
  });
  $('style-row').style.display = styles.length ? 'flex' : 'none';
  matfilter.innerHTML = '<option value="all">كل الخامات</option>' + mats.map(function(m){ return '<option value="' + m + '">' + MAT_L[m] + '</option>'; }).join('');
  matfilter.value = 'all';
  $('mat-row').style.display = mats.length ? 'flex' : 'none';
  applyFilters();
}
function applyFilters(){
  var sec = document.querySelector('#catalog section.active-sec');
  var n = 0;
  if (sec) sec.querySelectorAll('.card').forEach(function(card){
    var okS = fStyle === 'all' || card.dataset.style === fStyle;
    var okM = fMat === 'all' || (',' + (card.dataset.mats || '') + ',').indexOf(',' + fMat + ',') >= 0;
    var show = okS && okM;
    card.style.display = show ? '' : 'none';
    if (show) n++;
  });
  $('empty-note').style.display = (sec && n === 0) ? 'block' : 'none';
}
stylechips.addEventListener('click', function(e){
  var b = e.target.closest('.fchip'); if (!b) return;
  fStyle = b.dataset.v;
  stylechips.querySelectorAll('.fchip').forEach(function(x){ x.classList.toggle('on', x === b); });
  applyFilters();
});
matfilter.addEventListener('change', function(){ fMat = matfilter.value; applyFilters(); });

/* ---------- قسم الخامات والتشطيبات: البطاقات من البيانات ---------- */
function matCard(item, kind){
  var a = document.createElement('article');
  a.className = 'mat-card'; a.setAttribute('role', 'button'); a.setAttribute('tabindex', '0');
  a.setAttribute('aria-label', 'تفاصيل ' + item.name);
  var rowLab = kind === 'wood' ? 'بيتستخدم في' : 'الشكل';
  var rowVal = kind === 'wood' ? item.uses : item.look;
  a.innerHTML = '<span class="im"><img loading="lazy" src="images/' + item.img + '" alt="' + item.alt + '"></span><div class="tx">' +
    '<h4>' + item.name + '</h4><p>' + item.intro + '</p>' +
    '<div class="mrow"><b>' + rowLab + '</b><span>' + rowVal + '</span></div>' +
    '<span class="more">دوس هنا للتفاصيل والمميزات</span></div>';
  a.addEventListener('click', function(){ openMatModal(kind, item); });
  a.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMatModal(kind, item); } });
  return a;
}
WOODS.forEach(function(w){ $('woods-grid').appendChild(matCard(w, 'wood')); });
FINISHES.forEach(function(f){ $('finishes-grid').appendChild(matCard(f, 'finish')); });

/* ---------- نافذة تفاصيل الخامة / التشطيب ---------- */
var matModal = $('mat-modal');
function openMatModal(kind, item){
  $('mm-kind').textContent = kind === 'wood' ? 'الأخشاب والخامات' : 'التشطيبات النهائية';
  var im = $('mm-img');
  im.src = 'images/' + item.img; im.alt = item.alt;
  delete im.dataset.fbk;
  $('mm-name').textContent = item.name;
  $('mm-intro').textContent = item.intro;
  var rows = [];
  if (kind === 'wood') {
    rows.push(['الملمس', item.texture]);
    rows.push(['بيتستخدم في', item.uses]);
  } else {
    rows.push(['الشكل', item.look]);
    rows.push(['الملمس', item.texture]);
    rows.push(['العمر والتحمل', item.life]);
    rows.push(['أنسب استخدام', item.uses]);
  }
  $('mm-rows').innerHTML = rows.map(function(r){ return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
  $('mm-feats').innerHTML = item.features.map(function(f){
    return '<li><svg class="ic"><use href="#i-check"/></svg><span>' + f + '</span></li>';
  }).join('');
  $('mm-wa').href = waLink('أهلاً الحمد للموبيليا، عايز أطلب تفصيل قطعة — ' + (kind === 'wood' ? 'الخامة: ' : 'التشطيب: ') + item.name);
  matModal.classList.add('open');
  matModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  matModal.querySelector('.mm-panel').scrollTop = 0;
}
function closeMatModal(){
  matModal.classList.remove('open');
  matModal.setAttribute('aria-hidden', 'true');
  if (!sheet.classList.contains('open')) document.body.style.overflow = '';
}
$('mm-close').addEventListener('click', closeMatModal);
$('mm-ovl').addEventListener('click', closeMatModal);

/* ---------- منتقي «اختر خاماتك» ---------- */
function renderPickChips(boxId, values, group){
  var box = $(boxId);
  values.forEach(function(v){
    var b = document.createElement('button');
    b.className = 'pick-chip'; b.type = 'button';
    b.dataset.g = group; b.dataset.v = v; b.setAttribute('aria-pressed', 'false');
    b.textContent = v;
    box.appendChild(b);
  });
}
renderPickChips('pick-woods', PICK.woods, 'wood');
renderPickChips('pick-finishes', PICK.finishes, 'finish');
var pick = { wood: null, finish: null };
function pickUpdate(){
  var parts = [];
  if (pick.wood) parts.push('الخامة: ' + pick.wood);
  if (pick.finish) parts.push('التشطيب: ' + pick.finish);
  $('pick-summary').textContent = parts.length
    ? ('اختيارك: ' + parts.join(' — ') + '. دوس الزرار وهنكمل معاك المقاس واللون على واتساب.')
    : 'اختار الخامة والتشطيب اللي يعجبوك، وهنظبط طلبك على واتساب.';
  var msg = 'أهلاً الحمد للموبيليا، عايز أطلب تفصيل قطعة' + (parts.length ? ' — ' + parts.join('، ') : '');
  $('pick-wa').href = waLink(msg);
}
document.querySelectorAll('.pick-chip').forEach(function(ch){
  ch.addEventListener('click', function(){
    var g = ch.dataset.g;
    document.querySelectorAll('.pick-chip[data-g="' + g + '"]').forEach(function(x){ x.setAttribute('aria-pressed', 'false'); });
    ch.setAttribute('aria-pressed', 'true');
    pick[g] = ch.dataset.v;
    pickUpdate();
  });
});
pickUpdate();

/* ---------- نموذج «اطلب تفصيل»: ملخص حي + واتساب + نسخ ---------- */
var ofRoom = $('of-room'), ofStyle = $('of-style'), ofWood = $('of-wood'),
    ofFinish = $('of-finish'), ofSize = $('of-size'), ofNotes = $('of-notes');
ofRoom.innerHTML = '<option value="">اختار نوع القطعة…</option>' +
  CATS.map(function(c){ return '<option value="' + c.name + '">' + c.name + '</option>'; }).join('') +
  '<option value="قطعة خاصة / أخرى">قطعة خاصة / أخرى</option>';
ofWood.innerHTML = '<option value="">لسه هختار معاكم</option>' +
  PICK.woods.map(function(w){ return '<option value="' + w + '">' + w + '</option>'; }).join('');
ofFinish.innerHTML = '<option value="">لسه هختار معاكم</option>' +
  PICK.finishes.map(function(f){ return '<option value="' + f + '">' + f + '</option>'; }).join('');
function ofData(){
  return [
    ['نوع الغرفة / القطعة', ofRoom.value],
    ['النمط', ofStyle.value],
    ['الخامة', ofWood.value],
    ['التشطيب', ofFinish.value],
    ['المقاسات', ofSize.value.trim()],
    ['ملاحظات', ofNotes.value.trim()]
  ];
}
function ofText(){
  var lines = ofData().filter(function(r){ return r[1]; })
    .map(function(r){ return r[0] + ': ' + r[1]; });
  return lines.length
    ? 'أهلاً الحمد للموبيليا، عايز أطلب تفصيل قطعة:\n' + lines.join('\n')
    : 'أهلاً الحمد للموبيليا، عايز أطلب تفصيل قطعة — كلمني نظبط التفاصيل والمقاسات.';
}
function ofRender(){
  $('of-summary').innerHTML = ofData().map(function(r){
    return '<div class="osum-row"><b>' + r[0] + '</b>' +
      (r[1] ? '<span>' + r[1].replace(/</g, '&lt;') + '</span>' : '<span class="empty">لسه ما اخترتش</span>') + '</div>';
  }).join('');
  $('of-wa').href = waLink(ofText());
}
[ofRoom, ofStyle, ofWood, ofFinish].forEach(function(el){ el.addEventListener('change', ofRender); });
[ofSize, ofNotes].forEach(function(el){ el.addEventListener('input', ofRender); });
ofRender();
var toastTimer = null;
function showToast(msg){
  var t = $('toast');
  t.innerHTML = '<svg class="ic"><use href="#i-check"/></svg>' + msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('on'); }, 2600);
}
$('of-copy').addEventListener('click', function(){
  var txt = ofText();
  function done(){ showToast('تم نسخ ملخص الطلب'); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(done, function(){ copyFallback(txt); done(); });
  } else { copyFallback(txt); done(); }
});
function copyFallback(txt){
  var ta = document.createElement('textarea');
  ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}

/* ---------- من بيان القطعة إلى قسم الخامات ---------- */
$('matbox-go').addEventListener('click', function(){
  closeSheet();
  if (document.body.dataset.view === 'cat') { curCat = null; document.body.dataset.view = 'home'; history.pushState({}, ''); }
  setTimeout(function(){ var m = $('materials'); if (m) m.scrollIntoView(); }, 40);
});

/* ---------- لوحة المفاتيح: إغلاق وتنقل ---------- */
document.addEventListener('keydown', function(e){
  if (e.key === 'Escape'){
    if (viewer.classList.contains('open')) closeViewer();
    else if (matModal.classList.contains('open')) closeMatModal();
    else if (sheet.classList.contains('open')) closeSheet();
    else closeDrawer();
  }
  if (viewer.classList.contains('open')){ if (e.key === 'ArrowLeft') vNav(1); if (e.key === 'ArrowRight') vNav(-1); }
});

/* ---------- الظهور عند التمرير (Reveal on scroll) ---------- */
(function(){
  var els = document.querySelectorAll('.card, .tile, .feat-card, .step, .mat-card, .pick-wrap, .info-card, .osummary, .order-form');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting) { en.target.classList.add('rv'); io.unobserve(en.target); }
    });
  }, {threshold: 0.08});
  els.forEach(function(el, i){ el.style.setProperty('--d', (i % 8) * 0.04 + 's'); io.observe(el); });
})();
