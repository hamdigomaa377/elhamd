/* =====================================================================
   الحمد للموبيليا — script.js (v14)
   التنظيم: ثوابت → لغة AR/EN → درج → بلاطات → كتالوج وفلاتر → شيت وعارض
   → خامات ومنتقي → نموذج طلب → حركة GSAP → تهيئة
   ملاحظة: النصوص الثابتة في HTML تُترجم عبر I18N_STATIC في نهاية هذا الملف.
   ===================================================================== */
'use strict';

/* ===== 0) ثوابت وأدوات عامة ===== */
const WA = '201029660311';
const $  = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const waURL = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const views = p => [p.img, p.img2, p.img3].concat(p.more || []).filter(Boolean);
const esc = s => String(s == null ? '' : s);

/* صورة بديلة تلقائية: أي صورة تفشل تُستبدل بلوحة البراند */
document.addEventListener('error', e => {
  const t = e.target;
  if (t && t.tagName === 'IMG' && !t.dataset.fbk) { t.dataset.fbk = '1'; t.src = 'images/placeholder.jpg'; }
}, true);

/* ===== 1) اللغة: قاموس الواجهة AR/EN ===== */
let LANG = 'ar';
try { LANG = localStorage.getItem('elhamd-lang') === 'en' ? 'en' : 'ar'; } catch (e) {}
const STR = {
ar: {
  title: 'الحمد للموبيليا — أثاث فاخر وتفصيل على المقاس', close: 'إغلاق',
  all: 'الكل', details: 'التفاصيل', multi: 'مناظر متعددة', flip: 'تقليب المناظر',
  go_order: 'اطلبها واتساب', go_browse: 'تصفح القسم', badge_own: 'من شغلنا',
  sub_own: 'من شغلنا الحقيقي — ويتفصّل على مقاسك', sub_friend: 'تصميم يتنفذ تفصيل على مقاسك', sub_gen: 'تفصيل على المقاس — خشب طبيعي',
  sh_mats_own: 'الخامات المذكورة في بيانات هذه القطعة: {mats} — وتقدر تطلبها بخامات تانية من قسم الخامات والتشطيبات.',
  kind_own: 'من شغلنا', kind_friend: 'من شغل صديق الورشة',
  pick_default: 'اختار الخامة والتشطيب اللي يعجبوك، وهنجهزلك طلبك بيهم على واتساب.',
  gloss_note: 'متاح بدرجات لونية متعددة — هنظبط الدرجة معاك.',
  other_room: 'أخرى (اكتبها في الملاحظات)',
  sh_mats_specific: 'الخامات المحددة لهذه القطعة: {mats}. وهنساعدك تختار التشطيب الأنسب لذوقك واستخدامك.',
  mm_kind_wood: 'خامة', mm_kind_fin: 'تشطيب',
  row_texture: 'الملمس', row_uses: 'أنسب استخدام', row_look: 'الشكل', row_life: 'العمر والصيانة',
  copied: 'اتنسخ الملخص — الصقه في أي محادثة',
  wa_hello: 'أهلاً الحمد للموبيليا،',
  wa_piece: 'عايز أطلب القطعة دي:', wa_piece_own: 'دي من شغل الورشة نفسه.',
  wa_piece_q: 'ممكن تفاصيل أكتر عن المقاسات والخامة والتشطيب؟',
  wa_mat: 'عايز أطلب تفصيل بالخامة دي:', wa_mat_fin: 'عايز أطلب تفصيل بالتشطيب ده:',
  wa_pick: 'عايز أطلب تفصيل بالخامات دي:', wa_order_title: 'طلب تفصيل جديد:',
  sum_room: 'الغرفة / القطعة', sum_style: 'النمط', sum_wood: 'الخامة', sum_finish: 'التشطيب',
  sum_fabric: 'التنجيد', sum_size: 'المقاسات', sum_notes: 'ملاحظات',
  unset: '— لسه ما اخترتش —',
  motion_on: 'الحركة: تشغيل', motion_off: 'الحركة: إيقاف',
  craft_items: ''
},
en: {
  title: 'Elhamd Mobilia — Fine Furniture, Made to Measure', close: 'Close',
  all: 'All', details: 'Details', multi: 'Multiple views', flip: 'Flip views',
  go_order: 'Order on WhatsApp', go_browse: 'Browse category', badge_own: 'Our own work',
  sub_own: 'Our real workshop work — tailored to your size', sub_friend: 'A design built custom to your size', sub_gen: 'Made to measure — natural wood',
  sh_mats_own: 'Materials listed for this piece: {mats} — you can also order it in other materials from the Materials & Finishes section.',
  kind_own: 'Our own work', kind_friend: 'By a workshop friend',
  pick_default: 'Pick the material and finish you like, and we will prepare your order with them on WhatsApp.',
  gloss_note: 'Available in many shades — we will fine-tune the shade with you.',
  other_room: 'Other (write it in the notes)',
  sh_mats_specific: 'Materials specified for this piece: {mats}. We will help you choose the finish that suits your taste and use.',
  mm_kind_wood: 'Material', mm_kind_fin: 'Finish',
  row_texture: 'Texture', row_uses: 'Best for', row_look: 'Look', row_life: 'Durability & care',
  copied: 'Summary copied — paste it in any chat',
  wa_hello: 'Hello Elhamd Mobilia,',
  wa_piece: 'I would like to order this piece:', wa_piece_own: 'This one is from the workshop itself.',
  wa_piece_q: 'Could I get more details on sizes, material and finish?',
  wa_mat: 'I would like a custom order with this material:', wa_mat_fin: 'I would like a custom order with this finish:',
  wa_pick: 'I would like a custom order with these materials:', wa_order_title: 'New custom order:',
  sum_room: 'Room / piece', sum_style: 'Style', sum_wood: 'Material', sum_finish: 'Finish',
  sum_fabric: 'Upholstery', sum_size: 'Sizes', sum_notes: 'Notes',
  unset: '— not chosen yet —',
  motion_on: 'Motion: On', motion_off: 'Motion: Off',
  craft_items: ''
}};
STR.ar.craft_items =
  '<div class="craft-it"><svg class="ic"><use href="#i-layers"/></svg><div><b>كبس إسباني</b><span>ألواح مكبوسة بخامات إسبانية لكثافة وثبات أعلى</span></div></div>' +
  '<div class="craft-it"><svg class="ic"><use href="#i-sofa"/></svg><div><b>إسفنج عالي الكثافة</b><span>تنجيد مريح ما يهبطش مع الاستخدام</span></div></div>' +
  '<div class="craft-it"><svg class="ic"><use href="#i-fabric"/></svg><div><b>أقمشة كتان وقطيفة مستوردة</b><span>خامات تنجيد مختارة لونًا وملمسًا</span></div></div>' +
  '<div class="craft-it"><svg class="ic"><use href="#i-hinge"/></svg><div><b>مفصلات إغلاق هادئ</b><span>Soft-Close — الضلفة تقفل بهدوء من غير خبط</span></div></div>' +
  '<div class="craft-it"><svg class="ic"><use href="#i-drawer"/></svg><div><b>مجاري تلسكوبية</b><span>أدراج بتفتح كاملة وبتشيل أوزان تقيلة</span></div></div>';
STR.en.craft_items =
  '<div class="craft-it"><svg class="ic"><use href="#i-layers"/></svg><div><b>Spanish pressing</b><span>Boards pressed with Spanish materials for higher density and stability</span></div></div>' +
  '<div class="craft-it"><svg class="ic"><use href="#i-sofa"/></svg><div><b>High-density foam</b><span>Comfortable upholstery that does not sag with use</span></div></div>' +
  '<div class="craft-it"><svg class="ic"><use href="#i-fabric"/></svg><div><b>Imported linen & velvet</b><span>Upholstery fabrics chosen for colour and feel</span></div></div>' +
  '<div class="craft-it"><svg class="ic"><use href="#i-hinge"/></svg><div><b>Soft-close hinges</b><span>Doors close quietly, with no slamming</span></div></div>' +
  '<div class="craft-it"><svg class="ic"><use href="#i-drawer"/></svg><div><b>Telescopic slides</b><span>Drawers open fully and carry heavy loads</span></div></div>';
const T = k => (STR[LANG] && STR[LANG][k]) || STR.ar[k] || k;
const STYLES = { modern: { ar: 'مودرن', en: 'Modern' }, neo: { ar: 'نيوكلاسيك', en: 'Neoclassical' },
  mix: { ar: 'مزيج', en: 'Mixed' }, classic: { ar: 'كلاسيك', en: 'Classic' }, rustic: { ar: 'ريفي', en: 'Rustic' } };
const MATS_L = { zan: { ar: 'زان طبيعي', en: 'Natural beech' }, veneer: { ar: 'قشرة طبيعية', en: 'Natural veneer' },
  mdf: { ar: 'MDF', en: 'MDF' }, contre: { ar: 'كونتر', en: 'Blockboard' }, metal: { ar: 'معدن', en: 'Metal' },
  fabric: { ar: 'قماش', en: 'Fabric' }, glass: { ar: 'زجاج', en: 'Glass' } };
const FABRICS = [
  { v: 'إسفنج عالي الكثافة + كتان', ar: 'إسفنج عالي الكثافة + كتان', en: 'High-density foam + linen' },
  { v: 'إسفنج عالي الكثافة + قطيفة مستوردة', ar: 'إسفنج عالي الكثافة + قطيفة مستوردة', en: 'High-density foam + imported velvet' },
  { v: 'إسفنج عالي الكثافة + قماش من اختياري', ar: 'إسفنج عالي الكثافة + قماش من اختياري', en: 'High-density foam + fabric of my choice' }];
const pname = p => (LANG === 'en' && p.en ? p.en : p.t);
const catName = c => (LANG === 'en' && c.name_en ? c.name_en : c.name);
const catTag = c => (LANG === 'en' && c.tag_en ? c.tag_en : c.tag);
const styleLabel = k => (STYLES[k] ? STYLES[k][LANG] : k);
const matLabel = k => (MATS_L[k] ? MATS_L[k][LANG] : k);
const itemName = it => (LANG === 'en' && it.name_en ? it.name_en : it.name);
const pickLabel = (arr, arrEn, v) => (LANG === 'en' && arrEn ? (arrEn[arr.indexOf(v)] || v) : v);
const CAT_ICON = { salons: 'i-sofa', bedrooms: 'i-bed', kids: 'i-kids', dining: 'i-dining', corners: 'i-corner', dressing: 'i-wardrobe', tv: 'i-tv', buffet: 'i-buffet', offices: 'i-desk', shoes: 'i-shoe' };
/* القطع مسطّحة من أقسام البيانات مع وسم القسم */
const PIECES = [];
CATS.forEach(c => (c.prods || []).forEach(pr => PIECES.push(Object.assign({}, pr, { cat: c.id }))));
const styleKey = p => (Array.isArray(p.style) ? (p.style[0] || null) : (p.style || null));
function subOf(p) { return p.kind === 'own' ? T('sub_own') : p.kind === 'friend' ? T('sub_friend') : T('sub_gen'); }
function conceptOf(p) {
  if (p.d) return p.d;
  const cat = CATS.find(c => c.id === p.cat);
  const st = styleKey(p);
  if (LANG === 'en') return 'A piece from the ' + (cat ? catName(cat) : '') + ' collection' + (st ? ', in a ' + styleLabel(st).toLowerCase() + ' style' : '') + ' — built custom to your home, in the material and colour you choose, with clean lines and a finish made to last.';
  return 'قطعة من قسم ' + (cat ? cat.name : '') + (st ? ' بنمط ' + styleLabel(st) : '') + ' — تتنفذ عندنا تفصيل على مقاس بيتك، بالخامة واللون اللي تختاره، وبخطوط نظيفة وتشطيب متقن يعيش معاك.';
}

/* تطبيق اللغة على النصوص الثابتة (قاموس I18N_STATIC في نهاية الملف) */
function applyLangStatics() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'en' ? 'ltr' : 'rtl';
  document.title = T('title');
  const dict = window.I18N_STATIC && window.I18N_STATIC[LANG];
  if (dict) {
    $$('[data-i18n]').forEach(el => { const k = el.getAttribute('data-i18n'); if (dict[k] != null) el.textContent = dict[k]; });
    $$('[data-i18n-html]').forEach(el => { const k = el.getAttribute('data-i18n-html'); if (dict[k] != null) el.innerHTML = dict[k]; });
    $$('[data-i18n-ph]').forEach(el => { const k = el.getAttribute('data-i18n-ph'); if (dict[k] != null) el.setAttribute('placeholder', dict[k]); });
  }
  $$('.craft-grid').forEach(el => { el.innerHTML = T('craft_items'); });
  const lt = $('#lang-toggle');
  if (lt) lt.textContent = LANG === 'ar' ? 'EN' : 'عربي';
  $$('.xbtn').forEach(b => b.setAttribute('aria-label', T('close')));
  updateMotionBtn();
}

/* ===== 2) قائمة الموبايل (Drawer) ===== */
const drawer = $('#drawer'), ovl = $('#ovl'), sheet = $('#sheet'), menuBtn = $('#menu-open');
function openDrawer() { if (!drawer.classList.contains('open')) navPush('drawer'); drawer.classList.add('open'); ovl.classList.add('on'); menuBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; }
function closeDrawer() { drawer.classList.remove('open'); ovl.classList.remove('on'); menuBtn.setAttribute('aria-expanded', 'false'); if (!sheet.classList.contains('open')) document.body.style.overflow = ''; }
menuBtn.addEventListener('click', openDrawer);
$('#menu-close').addEventListener('click', () => navBackOr('drawer', closeDrawer));
ovl.addEventListener('click', () => navBackOr('drawer', closeDrawer));
$$('.dlink').forEach(a => a.addEventListener('click', closeDrawer));
function buildDrawerCats() {
  const dc = $('#drawer-cats'); dc.innerHTML = '';
  CATS.forEach(c => {
    const b = document.createElement('button');
    b.className = 'd-cat'; b.type = 'button';
    b.innerHTML = '<svg class="ic"><use href="#' + (CAT_ICON[c.id] || 'i-sofa') + '"/></svg>' + esc(catName(c));
    b.addEventListener('click', () => { closeDrawer(); openCat(c.id, true); });
    dc.appendChild(b);
  });
}

/* هيدر أنحف عند التمرير */
window.addEventListener('scroll', () => {
  $('#site-head').classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

/* ===== 3) بلاطات الأقسام ===== */
function buildTiles() {
  const tiles = $('#tiles-grid'); tiles.innerHTML = '';
  CATS.forEach((c, i) => {
    const a = document.createElement('a');
    a.className = 'tile' + ([0, 3, 7].includes(i) ? ' wide' : '');
    a.href = '#';
    a.innerHTML = '<img src="images/' + c.cover + '" alt="" loading="lazy" decoding="async">' +
      '<span class="t-veil"></span>' +
      '<span class="t-ic"><svg class="ic"><use href="#' + (CAT_ICON[c.id] || 'i-sofa') + '"/></svg></span>' +
      '<span class="t-meta"><b>' + esc(catName(c)) + '</b><small>' + esc(catTag(c)) + '</small>' +
      '<span class="t-go">' + T('go_browse') + ' <i>←</i></span></span>';
    a.addEventListener('click', e => { e.preventDefault(); openCat(c.id, true); });
    tiles.appendChild(a);
  });
}

/* ===== 4) الكتالوج: البطاقات والفلاتر والتنقل ===== */
let curCat = null;
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('rv'); io.unobserve(e.target); }
}), { threshold: .08 });
function observeRv(scope) { $$('.card,.feat-card,.tile', scope || document).forEach(el => io.observe(el)); }

function stampMark() {
  return '<span class="stamp-mark" aria-hidden="true"><span>' + (LANG === 'en' ? 'CRAFT' : 'حرفة') + '</span><b>' + (LANG === 'en' ? 'ELHAMD' : 'الحمد') + '</b></span>';
}
function imHTML(p) {
  const vs = views(p);
  const alt = vs.length > 1 ? '<img class="alt" src="images/' + vs[1] + '" alt="" loading="lazy" decoding="async">' : '';
  const st = styleKey(p);
  return '<span class="im"><img src="images/' + vs[0] + '" alt="" loading="lazy" decoding="async">' + alt +
    (st ? '<span class="style-tag">' + esc(styleLabel(st)) + '</span>' : '') +
    (vs.length > 1 ? '<span class="mv-badge">' + T('multi') + '</span>' : '') +
    (vs.length > 1 ? '<span class="flip" role="button" aria-label="' + T('flip') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4 3 8l4 4"/><path d="M3 8h14"/><path d="m17 20 4-4-4-4"/><path d="M21 16H7"/></svg></span>' : '') +
    (p.kind === 'own' ? stampMark() : '') + '</span>';
}
function cardHTML(p, feat) {
  if (feat) return imHTML(p) + '<span class="tx"><span class="badge">' + T('badge_own') + '</span><h3>' + esc(pname(p)) + '</h3><p>' + esc(p.d || '') + '</p></span>';
  return imHTML(p) + '<span class="tx"><h3>' + esc(pname(p)) + '</h3><p class="sub">' + subOf(p) + '</p>' +
    '<span class="go">' + T('go_order') + '</span></span>';
}
function makeCard(p, feat) {
  const b = document.createElement('button');
  b.className = feat ? 'feat-card' : 'card'; b.type = 'button';
  b.innerHTML = cardHTML(p, feat);
  const flipEl = b.querySelector('.flip');
  if (flipEl) {
    let cyc = 0;
    flipEl.addEventListener('click', e => {
      e.stopPropagation();
      const vs = views(p);
      cyc = (cyc + 1) % vs.length;
      b.querySelector('.im > img').src = 'images/' + vs[cyc];
      const alt = b.querySelector('.im > img.alt');
      if (alt) alt.src = 'images/' + vs[(cyc + 1) % vs.length];
    });
  }
  b.addEventListener('click', () => openSheet(p, curCat));
  return b;
}
function buildFeat() {
  const fg = $('#feat-grid'); fg.innerHTML = '';
  PIECES.filter(p => p.kind === 'own').forEach(p => fg.appendChild(makeCard(p, true)));
}
function buildCatalog() {
  const cat = $('#catalog'); cat.innerHTML = '';
  CATS.forEach(c => {
    const sec = document.createElement('section');
    sec.className = 'block cat-sec'; sec.id = 'sec-' + c.id; sec.dataset.cat = c.id;
    const head = document.createElement('div');
    head.className = 'sec-head wrap';
    head.innerHTML = '<h2>' + esc(catName(c)) + '</h2><span class="rule"></span><span class="cnt">' + esc(catTag(c)) + '</span>';
    sec.appendChild(head);
    const grid = document.createElement('div');
    grid.className = 'grid wrap';
    PIECES.filter(p => p.cat === c.id).forEach(p => grid.appendChild(makeCard(p, false)));
    sec.appendChild(grid);
    cat.appendChild(sec);
  });
}
function setActiveSec() {
  $$('#catalog section').forEach(s => s.classList.toggle('active-sec', s.dataset.cat === curCat));
  $$('#catchips .chipbtn').forEach(b => b.classList.toggle('on', b.dataset.cat === curCat));
  const c = CATS.find(x => x.id === curCat);
  if (c) $('#catbar-name').textContent = catName(c);
}
function openCat(id, scroll) {
  if (document.body.dataset.view !== 'cat') navPush('cat');
  curCat = id;
  document.body.dataset.view = 'cat';
  setActiveSec();
  buildFilters(id);
  if (window.__gsapOn && typeof revealSectionCards === 'function') revealSectionCards(id);
  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
}
function closeCat() {
  document.body.dataset.view = 'home';
  curCat = null;
  const t = $('#tiles');
  if (t) t.scrollIntoView({ behavior: 'smooth' });
}
$('#cat-back').addEventListener('click', () => navBackOr('cat', closeCat));
function buildCatChips() {
  const cc = $('#catchips'); cc.innerHTML = '';
  CATS.forEach(c => {
    const b = document.createElement('button');
    b.className = 'chipbtn'; b.type = 'button'; b.dataset.cat = c.id;
    b.textContent = catName(c);
    b.addEventListener('click', () => openCat(c.id, true));
    cc.appendChild(b);
  });
}
/* فلاتر النمط والخامة داخل القسم */
function buildFilters(catId) {
  const ps = PIECES.filter(p => p.cat === catId);
  const sc = $('#stylechips'); sc.innerHTML = '';
  const styles = [...new Set(ps.map(styleKey).filter(Boolean))];
  const mkChip = (val, label) => {
    const b = document.createElement('button');
    b.className = 'fchip' + (val === '' ? ' on' : ''); b.type = 'button';
    b.dataset.val = val; b.textContent = label;
    b.addEventListener('click', () => { $$('#stylechips .fchip').forEach(x => x.classList.remove('on')); b.classList.add('on'); applyFilters(); });
    return b;
  };
  sc.appendChild(mkChip('', T('all')));
  styles.forEach(st => sc.appendChild(mkChip(st, styleLabel(st))));
  const ms = $('#matfilter'); ms.innerHTML = '';
  const mats = [...new Set(ps.flatMap(p => p.mats || []))];
  const o0 = document.createElement('option'); o0.value = ''; o0.textContent = T('all'); ms.appendChild(o0);
  mats.forEach(m => { const o = document.createElement('option'); o.value = m; o.textContent = matLabel(m); ms.appendChild(o); });
  ms.onchange = applyFilters;
  applyFilters();
}
function applyFilters() {
  const sec = $('#sec-' + curCat); if (!sec) return;
  const onChip = $('#stylechips .fchip.on');
  const st = onChip ? onChip.dataset.val : '';
  const mt = $('#matfilter').value;
  const ps = PIECES.filter(p => p.cat === curCat);
  let n = 0;
  $$('.card', sec).forEach((card, i) => {
    const p = ps[i]; if (!p) return;
    const ok = (!st || styleKey(p) === st) && (!mt || (p.mats || []).includes(mt));
    card.style.display = ok ? '' : 'none';
    if (ok) n++;
  });
  $('#empty-note').style.display = n ? 'none' : '';
}
/* تمرير أفقي للتنقل بين الأقسام */
(function () {
  let sx = 0, sy = 0;
  document.addEventListener('touchstart', e => {
    if (document.body.dataset.view !== 'cat' || sheet.classList.contains('open')) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (document.body.dataset.view !== 'cat' || sheet.classList.contains('open') || !curCat) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) < 60 || Math.abs(dy) > 70) return;
    const i = CATS.findIndex(c => c.id === curCat);
    const rtl = LANG !== 'en';
    const next = rtl ? dx > 0 : dx < 0;
    const j = next ? i + 1 : i - 1;
    if (j >= 0 && j < CATS.length) openCat(CATS[j].id, true);
  }, { passive: true });
})();

/* ===== 5) شيت القطعة + العارض المكبر ===== */
const viewer = $('#viewer');
let curPiece = null, curView = 0, sheetBack = null;
function renderSheetView() {
  const vs = views(curPiece);
  curView = Math.max(0, Math.min(curView, vs.length - 1));
  $('#stage-img').src = 'images/' + vs[curView];
  const multi = vs.length > 1;
  $('#v-prev').style.display = multi ? '' : 'none';
  $('#v-next').style.display = multi ? '' : 'none';
  const dots = $('#dots'); dots.innerHTML = '';
  if (multi) vs.forEach((v, i) => { const d = document.createElement('i'); if (i === curView) d.className = 'on'; dots.appendChild(d); });
}
function openSheet(p, backCat) {
  curPiece = p; sheetBack = backCat || null; curView = 0;
  $('#sheet-title').textContent = pname(p);
  $('#sheet-desc').textContent = conceptOf(p);
  $('#sheet-badge').style.display = p.kind === 'own' ? '' : 'none';
  const cat = CATS.find(c => c.id === p.cat);
  $('#sheet-catname').textContent = cat ? catName(cat) : '';
  $('#sheet-cat').textContent = cat ? catName(cat) : '';
  const stk = styleKey(p);
  $('#row-style').style.display = stk ? '' : 'none';
  if (stk) $('#sheet-style').textContent = styleLabel(stk);
  const hasMats = !!(p.mats && p.mats.length);
  $('#row-mats').style.display = hasMats ? '' : 'none';
  if (hasMats) $('#sheet-mats').textContent = p.mats.map(matLabel).join(LANG === 'en' ? ', ' : '، ');
  const mo = $('#matbox-own'), mg = $('#matbox-gen');
  if (hasMats) { mo.style.display = 'block'; mo.textContent = T('sh_mats_own').replace('{mats}', p.mats.map(matLabel).join(LANG === 'en' ? ', ' : '، ')); mg.style.display = 'none'; }
  else { mo.style.display = 'none'; mg.style.display = 'block'; const dict = window.I18N_STATIC && window.I18N_STATIC[LANG]; if (dict && dict.sh_mats_gen) mg.textContent = dict.sh_mats_gen; }
  const lines = [T('wa_hello'), '', T('wa_piece'), '«' + pname(p) + '»'];
  if (p.kind === 'own') lines.push(T('wa_piece_own'));
  lines.push('', T('wa_piece_q'));
  $('#sheet-wa').href = waURL(lines.join('\n'));
  renderSheetView();
  if (!sheet.classList.contains('open')) navPush('sheet');
  sheet.classList.add('open');
  sheet.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}
function closeSheet() { sheet.classList.remove('open'); if (!drawer.classList.contains('open')) document.body.style.overflow = ''; }
$('#sheet-close').addEventListener('click', () => navBackOr('sheet', closeSheet));
$('#v-prev').addEventListener('click', () => { curView = (curView - 1 + views(curPiece).length) % views(curPiece).length; renderSheetView(); });
$('#v-next').addEventListener('click', () => { curView = (curView + 1) % views(curPiece).length; renderSheetView(); });
$('#stage-img').addEventListener('click', () => openViewer(curView));
$('#sheet-zoom').addEventListener('click', () => openViewer(curView));
$('#matbox-go').addEventListener('click', () => { closeSheet(); document.getElementById('materials').scrollIntoView({ behavior: 'smooth' }); });
(function () {
  let sx = 0;
  const st = $('#stage');
  st.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  st.addEventListener('touchend', e => {
    if (!curPiece || views(curPiece).length < 2) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) < 45) return;
    const rtl = LANG !== 'en';
    const fwd = rtl ? dx < 0 : dx > 0;
    curView = (curView + (fwd ? 1 : -1) + views(curPiece).length) % views(curPiece).length;
    renderSheetView();
  }, { passive: true });
})();
/* العارض المكبر: زوم وسحب وقرص */
let vScale = 1, vTx = 0, vTy = 0, vIdx = 0;
const vimg = $('#vimg');
function vApply() { vimg.style.transform = 'translate(' + vTx + 'px,' + vTy + 'px) scale(' + vScale + ')'; }
function vClamp() {
  const bx = Math.max(0, (vScale - 1) * vimg.clientWidth / 2), by = Math.max(0, (vScale - 1) * vimg.clientHeight / 2);
  vTx = Math.max(-bx, Math.min(bx, vTx)); vTy = Math.max(-by, Math.min(by, vTy));
}
function openViewer(i) {
  if (!curPiece) return;
  vIdx = i; vScale = 1; vTx = 0; vTy = 0;
  vimg.src = 'images/' + views(curPiece)[vIdx];
  vApply();
  const multi = views(curPiece).length > 1;
  $('#vv-prev').style.display = multi ? '' : 'none';
  $('#vv-next').style.display = multi ? '' : 'none';
  const dots = $('#vdots'); dots.innerHTML = '';
  if (multi) views(curPiece).forEach((v, j) => { const d = document.createElement('i'); if (j === vIdx) d.className = 'on'; dots.appendChild(d); });
  if (!viewer.classList.contains('open')) navPush('viewer');
  viewer.classList.add('open');
}
function closeViewer() { viewer.classList.remove('open'); }
function vNav(d) {
  const n = views(curPiece).length;
  vIdx = (vIdx + d + n) % n; vScale = 1; vTx = 0; vTy = 0;
  vimg.src = 'images/' + views(curPiece)[vIdx];
  vApply();
  $$('#vdots i').forEach((el, j) => el.classList.toggle('on', j === vIdx));
}
$('#viewer-close').addEventListener('click', () => navBackOr('viewer', closeViewer));
$('#vv-prev').addEventListener('click', () => vNav(-1));
$('#vv-next').addEventListener('click', () => vNav(1));
(function () {
  const st = $('#vstage');
  let drag = null, pinch = null;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  st.addEventListener('touchstart', e => {
    if (e.touches.length === 1) drag = { x: e.touches[0].clientX - vTx, y: e.touches[0].clientY - vTy };
    else if (e.touches.length === 2) { pinch = { d: dist(e.touches), s: vScale }; drag = null; }
  }, { passive: true });
  st.addEventListener('touchmove', e => {
    if (pinch && e.touches.length === 2) { vScale = Math.max(1, Math.min(5, pinch.s * dist(e.touches) / pinch.d)); vClamp(); vApply(); }
    else if (drag && e.touches.length === 1) { vTx = e.touches[0].clientX - drag.x; vTy = e.touches[0].clientY - drag.y; vClamp(); vApply(); }
  }, { passive: true });
  st.addEventListener('touchend', e => { if (e.touches.length < 2) pinch = null; drag = null; });
  st.addEventListener('wheel', e => {
    e.preventDefault();
    vScale = Math.max(1, Math.min(5, vScale * (e.deltaY < 0 ? 1.12 : 0.89)));
    vClamp(); vApply();
  }, { passive: false });
  st.addEventListener('dblclick', () => {
    if (vScale > 1) { vScale = 1; vTx = 0; vTy = 0; } else vScale = 2.2;
    vApply();
  });
  let md = null;
  st.addEventListener('mousedown', e => { md = { x: e.clientX - vTx, y: e.clientY - vTy }; });
  st.addEventListener('mousemove', e => { if (md) { vTx = e.clientX - md.x; vTy = e.clientY - md.y; vClamp(); vApply(); } });
  st.addEventListener('mouseup', () => { md = null; });
})();
/* إغلاق الطبقات بمفتاح Escape بالترتيب */
function closeAllLayers() {
  if (viewer.classList.contains('open')) return closeViewer();
  if (matModal.classList.contains('open')) return closeMatModal();
  if (sheet.classList.contains('open')) return closeSheet();
  if (drawer.classList.contains('open')) return closeDrawer();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllLayers(); });

/* ===== 6) الخامات والتشطيبات: البطاقات ونافذة التفاصيل ===== */
const matModal = $('#mat-modal');
const itemF = (it, k) => (LANG === 'en' && it[k + '_en'] ? it[k + '_en'] : it[k]);
function mrow(l, v) { return v ? '<div class="mrow"><b>' + esc(l) + '</b><span>' + esc(v) + '</span></div>' : ''; }
function matCard(it, kind) {
  const b = document.createElement('button');
  b.className = 'mat-card'; b.type = 'button';
  b.innerHTML = '<span class="mph"><img src="images/' + it.img + '" alt="" loading="lazy" decoding="async"><span class="medal"><svg class="ic"><use href="#' + it.icon + '"/></svg></span></span>' +
    '<span class="tx"><h4>' + esc(itemName(it)) + '</h4><p>' + esc(itemF(it, 'intro')) + '</p>' +
    (kind === 'wood' ? mrow(T('row_texture'), itemF(it, 'texture')) + mrow(T('row_uses'), itemF(it, 'uses'))
                     : mrow(T('row_look'), itemF(it, 'look')) + mrow(T('row_life'), itemF(it, 'life'))) +
    '<span class="more">' + T('details') + ' <span class="mono">+</span></span></span>';
  b.addEventListener('click', () => openMatModal(it, kind));
  return b;
}
function buildMats() {
  const wg = $('#woods-grid'); wg.innerHTML = ''; WOODS.forEach(it => wg.appendChild(matCard(it, 'wood')));
  const fg = $('#finishes-grid'); fg.innerHTML = ''; FINISHES.forEach(it => fg.appendChild(matCard(it, 'fin')));
}
function openMatModal(it, kind) {
  $('#mm-kind').textContent = kind === 'wood' ? T('mm_kind_wood') : T('mm_kind_fin');
  const img = $('#mm-img');
  delete img.dataset.fbk;
  img.src = 'images/' + it.img;
  $('#mm-use').setAttribute('href', '#' + it.icon);
  $('#mm-name').textContent = itemName(it);
  $('#mm-intro').textContent = itemF(it, 'intro');
  const mrowD = (l, v) => v ? '<div><dt>' + esc(l) + '</dt><dd>' + esc(v) + '</dd></div>' : '';
  $('#mm-rows').innerHTML = kind === 'wood'
    ? mrowD(T('row_texture'), itemF(it, 'texture')) + mrowD(T('row_uses'), itemF(it, 'uses'))
    : mrowD(T('row_look'), itemF(it, 'look')) + mrowD(T('row_life'), itemF(it, 'life'));
  const feats = (LANG === 'en' && it.features_en) ? it.features_en : it.features;
  $('#mm-feats').innerHTML = feats.map(x => '<li><svg class="ic"><use href="#i-check"/></svg><span>' + esc(x) + '</span></li>').join('');
  $('#mm-wa').href = waURL([T('wa_hello'), '', kind === 'wood' ? T('wa_mat') : T('wa_mat_fin'), '«' + itemName(it) + '»'].join('\n'));
  if (!matModal.classList.contains('open')) navPush('mat');
  matModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMatModal() { matModal.classList.remove('open'); if (!sheet.classList.contains('open') && !drawer.classList.contains('open')) document.body.style.overflow = ''; }
$('#mm-close').addEventListener('click', () => navBackOr('mat', closeMatModal));
$('.mm-ovl').addEventListener('click', () => navBackOr('mat', closeMatModal));

/* ===== 7) منتقي الخامات ===== */
const pickState = { wood: '', finish: '' };
function buildPicker() {
  const mk = (host, arr, arrEn, key) => {
    const h = $(host); h.innerHTML = '';
    arr.forEach(v => {
      const b = document.createElement('button');
      b.className = 'pick-chip'; b.type = 'button';
      b.setAttribute('aria-pressed', pickState[key] === v ? 'true' : 'false');
      b.textContent = pickLabel(arr, arrEn, v);
      b.addEventListener('click', () => { pickState[key] = pickState[key] === v ? '' : v; buildPicker(); });
      h.appendChild(b);
    });
  };
  mk('#pick-woods', PICK.woods, PICK.woods_en, 'wood');
  mk('#pick-finishes', PICK.finishes, PICK.finishes_en, 'finish');
  renderPick();
}
function renderPick() {
  const parts = [];
  if (pickState.wood) parts.push(T('sum_wood') + ': ' + pickLabel(PICK.woods, PICK.woods_en, pickState.wood));
  if (pickState.finish) parts.push(T('sum_finish') + ': ' + pickLabel(PICK.finishes, PICK.finishes_en, pickState.finish));
  let txt = parts.length ? parts.join(' + ') : T('pick_default');
  if (pickState.finish === 'دوكو فرن لامع') txt += ' — ' + T('gloss_note');
  $('#pick-summary').textContent = txt;
  const lines = [T('wa_hello'), '', T('wa_pick')];
  if (pickState.wood) lines.push(T('sum_wood') + ': ' + pickState.wood);
  if (pickState.finish) lines.push(T('sum_finish') + ': ' + pickState.finish);
  if (pickState.finish === 'دوكو فرن لامع') lines.push(T('gloss_note'));
  $('#pick-wa').href = waURL(lines.join('\n'));
}

/* ===== 8) نموذج طلب التفصيل ===== */
const optLater = () => ((window.I18N_STATIC || {})[LANG] || {}).opt_later || 'لسه هختار معاكم';
function fillSelect(sel, options) {
  const cur = sel.value;
  sel.innerHTML = '';
  options.forEach(o => { const op = document.createElement('option'); op.value = o.v; op.textContent = o.l; sel.appendChild(op); });
  if (options.some(o => o.v === cur)) sel.value = cur;
}
function buildOrder() {
  fillSelect($('#of-room'), [{ v: '', l: optLater() }]
    .concat(CATS.map(c => ({ v: c.name, l: catName(c) })))
    .concat([{ v: 'أخرى', l: T('other_room') }]));
  fillSelect($('#of-wood'), [{ v: '', l: optLater() }].concat(PICK.woods.map(v => ({ v, l: pickLabel(PICK.woods, PICK.woods_en, v) }))));
  fillSelect($('#of-finish'), [{ v: '', l: optLater() }].concat(PICK.finishes.map(v => ({ v, l: pickLabel(PICK.finishes, PICK.finishes_en, v) }))));
  fillSelect($('#of-fabric'), [{ v: '', l: optLater() }].concat(FABRICS.map(fb => ({ v: fb.v, l: fb[LANG] }))));
  ['#of-room', '#of-wood', '#of-finish', '#of-fabric'].forEach(s2 => { $(s2).onchange = renderSummary; });
  renderSummary();
}
const STYLE_VAL = { 'مودرن': { ar: 'مودرن', en: 'Modern' }, 'نيوكلاسيك': { ar: 'نيوكلاسيك', en: 'Neoclassical' },
  'مزيج مودرن ونيوكلاسيك': { ar: 'مزيج مودرن ونيوكلاسيك', en: 'Modern + Neoclassical mix' } };
function dispVal(kind, v) {
  if (!v) return '';
  if (kind === 'room') { if (v === 'أخرى') return T('other_room'); const c = CATS.find(x => x.name === v); return c ? catName(c) : v; }
  if (kind === 'style') return STYLE_VAL[v] ? STYLE_VAL[v][LANG] : v;
  if (kind === 'wood') return pickLabel(PICK.woods, PICK.woods_en, v);
  if (kind === 'finish') return pickLabel(PICK.finishes, PICK.finishes_en, v);
  if (kind === 'fabric') { const fb = FABRICS.find(x => x.v === v); return fb ? fb[LANG] : v; }
  return v;
}
function renderSummary() {
  const rows = [
    [T('sum_room'), dispVal('room', $('#of-room').value)],
    [T('sum_style'), dispVal('style', $('#of-style').value)],
    [T('sum_wood'), dispVal('wood', $('#of-wood').value)],
    [T('sum_finish'), dispVal('finish', $('#of-finish').value)],
    [T('sum_fabric'), dispVal('fabric', $('#of-fabric').value)],
    [T('sum_size'), $('#of-size').value.trim()],
    [T('sum_notes'), $('#of-notes').value.trim()]
  ];
  $('#of-summary').innerHTML = rows.map(r => '<div class="osum-row"><b>' + esc(r[0]) + '</b><span class="' + (r[1] ? '' : 'empty') + '">' + esc(r[1] || T('unset')) + '</span></div>').join('');
  const lines = [T('wa_order_title')];
  rows.forEach(r => { if (r[1]) lines.push(r[0] + ': ' + r[1]); });
  $('#of-wa').href = waURL(lines.join('\n'));
  return lines.join('\n');
}
let toastTimer = null;
function showToast(msg) {
  const t = $('#toast');
  t.innerHTML = '<svg class="ic"><use href="#i-check"/></svg><span>' + esc(msg) + '</span>';
  t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2400);
}
$('#of-copy').addEventListener('click', async () => {
  const txt = renderSummary();
  try { await navigator.clipboard.writeText(txt); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e2) {}
    ta.remove();
  }
  showToast(T('copied'));
});

/* روابط واتساب العامة */
function setStaticWA() {
  const msg = LANG === 'en' ? 'Hello Elhamd Mobilia, I would like to ask about your products' : 'أهلاً الحمد للموبيليا، عايز أستفسر عن منتجاتكم';
  ['wa-head', 'wa-hero', 'wa-float', 'wa-drawer'].forEach(id => { const el = document.getElementById(id); if (el) el.href = waURL(msg); });
}

/* ===== 9) تبديل اللغة ===== */
function rebuildDynamics() {
  buildDrawerCats(); buildTiles(); buildFeat(); buildCatalog(); buildCatChips();
  buildMats(); buildPicker(); buildOrder(); setStaticWA();
  if (curCat) { setActiveSec(); buildFilters(curCat); }
  if (sheet.classList.contains('open') && curPiece) openSheet(curPiece, sheetBack);
  observeRv();
}
$('#lang-toggle').addEventListener('click', () => {
  LANG = LANG === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('elhamd-lang', LANG); } catch (e) {}
  applyLangStatics();
  rebuildDynamics();
});

/* ===== 10) الحركة: GSAP + ScrollTrigger مع بوابات الأجهزة الضعيفة ===== */
let motionPref = 'on';
try { motionPref = localStorage.getItem('elhamd-motion') || 'on'; } catch (e) {}
const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
let gsapOn = false;
function updateMotionBtn() {
  const b = $('#motion-toggle'); if (!b) return;
  const off = motionPref === 'off';
  b.textContent = off ? T('motion_off') : T('motion_on');
  b.setAttribute('aria-pressed', off ? 'false' : 'true');
}
function motionAllowed() {
  if (motionPref === 'off' || reducedMQ.matches) return false;
  const conn = navigator.connection;
  if (conn && conn.saveData) return false;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return false;
  if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false;
  return true;
}
function loadScript(src) {
  return new Promise((res, rej) => {
    const sc = document.createElement('script');
    sc.src = src; sc.onload = res; sc.onerror = rej;
    document.head.appendChild(sc);
  });
}
const GSAP_SEL = '.hero .panel > *,.hero .photo img,.mq-in,.sec-head,.mat-card,.info-card,.step,.craft-it,.pick-wrap,.osummary,.tile,.feat-card,.card';
async function initMotion() {
  if (motionPref === 'off' || reducedMQ.matches) document.body.classList.add('no-motion');
  if (!motionAllowed()) { window.__gsapOn = false; return; }
  try {
    await loadScript('js/gsap.min.js');
    await loadScript('js/ScrollTrigger.min.js');
    if (!window.gsap || !window.ScrollTrigger) throw new Error('gsap missing');
    gsap.registerPlugin(ScrollTrigger);
    gsapOn = true; window.__gsapOn = true;
    /* دخول الهيرو */
    gsap.from('.hero .panel > *', { y: 26, autoAlpha: 0, duration: .85, stagger: .09, ease: 'power3.out', clearProps: 'transform' });
    /* بارالاكس خفيف لصورة الهيرو */
    gsap.to('.hero .photo img', { yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    /* الشريط المتحرك بتولي GSAP */
    document.body.classList.add('gsap-mq');
    gsap.fromTo('.mq-in', { x: 0 }, { x: '-50%', duration: 30, ease: 'none', repeat: -1 });
    /* ظهور تدريجي عند التمرير (دفعات) */
    const els = $$('.sec-head,.mat-card,.info-card,.step,.craft-it,.pick-wrap,.osummary,.tile,.feat-card');
    if (els.length) {
      gsap.set(els, { autoAlpha: 0, y: 22 });
      ScrollTrigger.batch(els, { start: 'top 94%',
        onEnter: b => gsap.to(b, { autoAlpha: 1, y: 0, duration: .6, stagger: .06, ease: 'power2.out', overwrite: true, clearProps: 'transform' }) });
      els.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * .94 && r.bottom > 0)
          gsap.to(el, { autoAlpha: 1, y: 0, duration: .5, ease: 'power2.out', overwrite: true, clearProps: 'transform' });
      });
    }
  } catch (err) {
    gsapOn = false; window.__gsapOn = false;
    document.body.classList.remove('gsap-mq');
    if (window.gsap) gsap.set(GSAP_SEL, { clearProps: 'all' });
  }
}
function revealSectionCards(id) {
  if (!gsapOn || !window.gsap) return;
  const sec = document.getElementById('sec-' + id); if (!sec) return;
  const cards = $$('.card', sec).filter(c => c.style.display !== 'none').slice(0, 24);
  if (cards.length) gsap.fromTo(cards, { autoAlpha: 0, y: 18 },
    { autoAlpha: 1, y: 0, duration: .45, stagger: .03, ease: 'power2.out', overwrite: true, clearProps: 'transform,opacity,visibility' });
}
$('#motion-toggle').addEventListener('click', () => {
  if (motionPref !== 'off') {
    motionPref = 'off';
    try { localStorage.setItem('elhamd-motion', 'off'); } catch (e) {}
    document.body.classList.add('no-motion');
    document.body.classList.remove('gsap-mq');
    if (window.gsap) {
      gsap.killTweensOf('*');
      if (window.ScrollTrigger) ScrollTrigger.getAll().forEach(t => t.kill());
      gsap.set(GSAP_SEL, { clearProps: 'opacity,visibility,transform' });
    }
    gsapOn = false; window.__gsapOn = false;
  } else {
    motionPref = 'on';
    try { localStorage.setItem('elhamd-motion', 'on'); } catch (e) {}
    location.reload();
  }
  updateMotionBtn();
});

/* ===== 11) قاموس النصوص الثابتة AR/EN ===== */
window.I18N_STATIC = {
ar: {
  brand: 'الحمد للموبيليا', logo_sub: 'أثاث فاخر — تفصيل على المقاس',
  brand_split: 'الحمد<br><span class="b">للموبيليا</span>',
  nav_cats: 'المجموعات', nav_own: 'من شغلنا', nav_mats: 'الخامات والتشطيبات', nav_order: 'اطلب تفصيل', nav_faq: 'الأسئلة الشائعة',
  wa: 'واتساب', wa_chat: 'كلمنا واتساب',
  drawer_cats: 'الأقسام', drawer_browse: 'تصفح الموقع', drawer_note: 'تفصيل على المقاس — شحن لجميع المحافظات',
  hero_kick: 'معرض أثاث — وتفصيل حسب الطلب',
  hero_p: 'أثاث يليق بذوقك الرفيع — تشكيلة مختارة من السوق المصري: صالونات وغرف نوم وسفرات وركنات بخشب زان طبيعي وتقفيل مميز، تتفصّل على مقاس بيتك على إيد نجارين متخصصين.',
  hero_explore: 'استكشف المجموعات',
  stat1_b: 'زان طبيعي', stat1_s: 'خامات أصلية', stat2_b: 'على مقاسك', stat2_s: 'تفصيل حسب الطلب',
  trust1: 'شحن لجميع المحافظات', trust1_s: 'توصيل لحد باب البيت',
  trust2: 'صناعة مصرية', trust2_s: 'من ورشنا مباشرة',
  trust3: 'تقفيل مميز', trust3_s: 'تشطيب نضيف من ورشتنا',
  trust4: 'خشب زان طبيعي', trust4_s: 'خامة تعيش سنين',
  sec_cats: 'المجموعات', cats_hint: 'اختار قسم واتفرج',
  sec_own: 'من شغلنا', own_hint: 'من ورشتنا لبيتك',
  own_sub: 'قطع صممناها ونفذناها بأيدينا في الورشة — وتتفصّل لك على مقاسك بنفس الجودة والتشطيب.',
  back_cats: '→ العودة للأقسام', f_style: 'النمط', f_mat: 'الخامة',
  empty_note: 'لا توجد قطع مطابقة لاختيارك في هذا القسم — جرّب اختيارًا آخر، أو اطلب تفصيلها على مقاسك من زرار الواتساب.',
  sec_mats: 'الخامات والتشطيبات', mats_hint: 'قلب شغلنا',
  mats_sub: 'كل قطعة عندنا بتبدأ من اختيار الخامة الصح. شغلنا بيمزج بين المودرن والنيوكلاسيك بخامات طبيعية وتشطيبات مدروسة — اتعرف عليها، وقارن بينها، واختار اللي يناسب ذوقك واستخدامك. دوس على أي بطاقة عشان تشوف تفاصيلها كاملة.',
  woods_h: 'الأخشاب والخامات', finishes_h: 'التشطيبات النهائية', compare_h: 'مقارنة سريعة بين التشطيبات',
  cmp_h1: 'التشطيب', cmp_h2: 'اللمعة', cmp_h3: 'الملمس', cmp_h4: 'مقاومة المية والرطوبة', cmp_h5: 'أنسب استخدام',
  cmp_duco: 'دوكو', cmp_duco_1: 'حسب اختيارك — مطفي أو لامع', cmp_duco_2: 'أملس وموحد', cmp_duco_3: 'عالية مع طبقة الحماية', cmp_duco_4: 'غرف النوم والأطفال والألوان الموحدة',
  cmp_ven: 'قشرة طبيعية', cmp_ven_1: 'هادية وطبيعية', cmp_ven_2: 'دافئ بعروق باينة', cmp_ven_3: 'متوسطة — تتجنب المية المباشرة', cmp_ven_4: 'الصالونات والدريسنج والقطع المميزة',
  cmp_mat: 'مطفي', cmp_mat_1: 'بلا لمعة', cmp_mat_2: 'مخملي ناعم', cmp_mat_3: 'عالية وبيخفي البصمات', cmp_mat_4: 'الاستخدام اليومي وغرف المعيشة',
  cmp_glo: 'دوكو فرن لامع', cmp_glo_1: 'لمعة مراية عالية', cmp_glo_2: 'زجاجي أملس', cmp_glo_3: 'عالية — طبقة فرن صلبة', cmp_glo_4: 'المداخل والبوفيهات وقطع العرض',
  cmp_pro: 'حماية ضد الرطوبة', cmp_pro_1: 'حسب التشطيب الأصلي', cmp_pro_2: 'حسب التشطيب الأصلي', cmp_pro_3: 'الأعلى — عزل كامل', cmp_pro_4: 'القطع القريبة من المية والرطوبة',
  info1_h: 'جودة تتطمن لها', info1_p: 'خامات أصلية وتقفيل مميز، وبنراجع كل قطعة قبل ما تطلع من الورشة.',
  info2_h: 'تفصيل حسب الطلب', info2_p: 'أي تصميم عندنا أو من عندك، بيتفصل على مقاس مساحتك بالخامة واللون اللي تختاره.',
  info3_h: 'صناعة من ورشتنا', info3_p: 'شغل مصري بأيدي نجارين متخصصين، وبنبعتلك صور أثناء التنفيذ.',
  craft_h: 'حرفية التنفيذ', pick_h: 'اختر خاماتك واطلب تفصيلك', pick_wood: 'الخامة الأساسية', pick_fin: 'التشطيب',
  pick_wa: 'اطلب بخاماتك على واتساب',
  sec_order: 'اطلب تفصيل', order_hint: 'طلبك بيتبعت واتساب جاهز',
  order_sub: 'عبّي اللي يعجبك من الخانات — الملخص بيتركب تحت وانت بتكتب، ولما تدوس إرسال هيوصلنا طلبك كامل على واتساب. المقاس واللون النهائي بنظبطهم معاك في المحادثة.',
  of_room: 'نوع الغرفة / القطعة', of_style: 'النمط', of_wood: 'الخامة المفضلة', of_finish: 'التشطيب المفضل',
  of_fabric: 'التنجيد (للركنات والأنتريهات)', of_size: 'المقاسات (لو معروفة)', of_notes: 'ملاحظات',
  of_size_ph: 'مثال: دولاب 240 سم عرض في 260 سم ارتفاع',
  of_notes_ph: 'أي تفاصيل تانية: لون معين، صورة عندك عايز زيها، ميعاد الاستلام…',
  opt_later: 'لسه هختار معاكم', opt_modern: 'مودرن', opt_neo: 'نيوكلاسيك', opt_mix: 'مزيج مودرن ونيوكلاسيك',
  sum_title: 'ملخص طلبك', sum_send: 'إرسال الطلب واتساب', sum_copy: 'نسخ ملخص الطلب',
  sum_note: 'من غير أي التزام — دي بداية كلام، وهنرد عليك بالتفاصيل والمقاس المناسب.',
  sec_how: 'إزاي تطلب؟',
  step1_h: 'اختار التصميم', step1_p: 'اتفرج على المجموعات، ولو عندك صورة أو فكرة خاصة ابعتهالنا.',
  step2_h: 'كلمنا واتساب', step2_p: 'هنظبط معاك المقاسات والخامة واللون، ونحدد معاك مدة التنفيذ بصراحة.',
  step3_h: 'التنفيذ في الورشة', step3_p: 'بنفذ قطعتك بخشب زان طبيعي وتشطيب نضيف، وبنبعتلك صور أثناء الشغل.',
  step4_h: 'التوصيل والتركيب', step4_p: 'توصلك لحد البيت وتستلمها جاهزة على الاستخدام.',
  sec_faq: 'أسئلة بتتكرر',
  faq1_q: 'التصميمات دي جاهزة ولا تفصيل؟', faq1_a: 'أي تصميم يعجبك بنفذه لك تفصيل على مقاسك، وتقدر تعدّل اللون والخامة والمقاسات. وفيه قطع من شغلنا جاهزة للعرض في قسم «من شغلنا».',
  faq2_q: 'بتستخدموا خشب إيه؟', faq2_a: 'الأساس عندنا خشب زان أحمر مبخّر في الهياكل، وقشرة طبيعية في التشطيبات — خامات تعيش وتستحمل.',
  faq3_q: 'فيه توصيل لمحافظتي؟', faq3_a: 'أيوه، بنشحن لجميع المحافظات لحد باب البيت.',
  faq4_q: 'مدة التنفيذ قد إيه؟', faq4_a: 'بتتحدد حسب القطعة وحجم الشغل، وهنقولك المدة بالظبط قبل ما نبدأ — وبنبعت صور أثناء التنفيذ.',
  faq5_q: 'ينفع أبعت صورة من عندي تنفذوها؟', faq5_a: 'أكيد — ابعت الصورة على واتساب وهنفذها لك بالمقاسات والخامة اللي تناسبك.',
  foot_tag: 'أثاث فاخر وتفصيل على المقاس', foot_ship: 'شحن لجميع المحافظات — صناعة مصرية بخامات طبيعية',
  stamp_top: 'حرفة', stamp_brand: 'الحمد', stamp_line: 'كل قطعة تطلع من ورشتنا شايلة بصمتنا',
  badge_own: 'من شغلنا', sh_cat: 'القسم', sh_style: 'النمط', sh_mat: 'الخامة', sh_custom: 'التعديل',
  sh_custom_v: 'قابل للتعديل والتفصيل حسب المقاس والطلب — اللون والخامة حسب اختيارك',
  sh_mats_gen: 'خامات متاحة لتفصيل هذه القطعة عندنا: خشب زان طبيعي للهياكل، وقشرة طبيعية أو ألواح MDF وكونتر للواجهات، وتشطيب دوكو مطفي أو دوكو فرن لامع أو قشرة طبيعية — وهنساعدك تختار الأنسب لذوقك واستخدامك.',
  sh_mats_go: 'اتعرف على الخامات والتشطيبات', sh_wa: 'اطلبها على واتساب', sh_zoom: 'شوف الصورة مكبرة',
  sh_hint: 'اسحب يمين وشمال للتنقل بين صور القطعة — ودوس على الصورة للتكبير.',
  mm_feats: 'أهم المميزات', mm_wa: 'اطلب تفصيل بالخامة دي واتساب'
},
en: {
  brand: 'Elhamd Mobilia', logo_sub: 'Fine furniture — made to measure',
  brand_split: 'Elhamd<br><span class="b">Mobilia</span>',
  nav_cats: 'Collections', nav_own: 'Our own work', nav_mats: 'Materials & Finishes', nav_order: 'Custom order', nav_faq: 'FAQ',
  wa: 'WhatsApp', wa_chat: 'Chat on WhatsApp',
  drawer_cats: 'Categories', drawer_browse: 'Browse', drawer_note: 'Made to measure — delivery to all governorates',
  hero_kick: 'Furniture showroom — custom made to order',
  hero_p: 'Furniture worthy of your taste — a hand-picked selection from the Egyptian market: salons, bedrooms, dining rooms and corner sofas in natural beech with fine finishing, tailored to your home by specialist carpenters.',
  hero_explore: 'Explore the collections',
  stat1_b: 'Natural beech', stat1_s: 'Genuine materials', stat2_b: 'Made to measure', stat2_s: 'Custom orders',
  trust1: 'Delivery to all governorates', trust1_s: 'Right to your door',
  trust2: 'Made in Egypt', trust2_s: 'Straight from our workshop',
  trust3: 'Fine finishing', trust3_s: 'Clean finishing from our workshop',
  trust4: 'Natural beech wood', trust4_s: 'Built to last for years',
  sec_cats: 'Collections', cats_hint: 'Pick a category and browse',
  sec_own: 'Our own work', own_hint: 'From our workshop to your home',
  own_sub: 'Pieces we designed and built with our own hands in the workshop — tailored for you to your sizes with the same quality and finish.',
  back_cats: '← Back to categories', f_style: 'Style', f_mat: 'Material',
  empty_note: 'No pieces match your choice in this category — try another filter, or order it custom-made to your size from the WhatsApp button.',
  sec_mats: 'Materials & Finishes', mats_hint: 'The heart of our craft',
  mats_sub: 'Every piece starts with choosing the right material. Our work blends modern and neoclassical styles with natural materials and considered finishes — get to know them, compare them, and pick what suits your taste and use. Tap any card for full details.',
  woods_h: 'Woods & Materials', finishes_h: 'Finishes', compare_h: 'Quick finish comparison',
  cmp_h1: 'Finish', cmp_h2: 'Sheen', cmp_h3: 'Feel', cmp_h4: 'Water & moisture resistance', cmp_h5: 'Best for',
  cmp_duco: 'Duco', cmp_duco_1: 'Your choice — matte or glossy', cmp_duco_2: 'Smooth and uniform', cmp_duco_3: 'High, with the protective coat', cmp_duco_4: 'Bedrooms, kids rooms and solid colours',
  cmp_ven: 'Natural veneer', cmp_ven_1: 'Calm and natural', cmp_ven_2: 'Warm with visible grain', cmp_ven_3: 'Medium — keep away from direct water', cmp_ven_4: 'Salons, dressing rooms and statement pieces',
  cmp_mat: 'Matte', cmp_mat_1: 'No sheen', cmp_mat_2: 'Soft and velvety', cmp_mat_3: 'High, and hides fingerprints', cmp_mat_4: 'Daily use and living rooms',
  cmp_glo: 'High-gloss oven duco', cmp_glo_1: 'High mirror sheen', cmp_glo_2: 'Glass-smooth', cmp_glo_3: 'High — hard oven-baked coat', cmp_glo_4: 'Entrances, buffets and display pieces',
  cmp_pro: 'Moisture protection', cmp_pro_1: 'Follows the base finish', cmp_pro_2: 'Follows the base finish', cmp_pro_3: 'The highest — full sealing', cmp_pro_4: 'Pieces near water and humidity',
  info1_h: 'Quality you can trust', info1_p: 'Genuine materials and fine finishing — we inspect every piece before it leaves the workshop.',
  info2_h: 'Made to order', info2_p: 'Any design of ours — or one of yours — is built to your space, in the material and colour you choose.',
  info3_h: 'From our workshop', info3_p: 'Egyptian craftsmanship by specialist carpenters, with photos sent to you during production.',
  craft_h: 'Craftsmanship in the details', pick_h: 'Choose your materials & order', pick_wood: 'Main material', pick_fin: 'Finish',
  pick_wa: 'Order with your materials on WhatsApp',
  sec_order: 'Custom order', order_hint: 'Your order is sent ready on WhatsApp',
  order_sub: 'Fill in what you like — the summary builds below as you type, and when you press send your full order reaches us on WhatsApp. Final size and colour are fine-tuned with you in the chat.',
  of_room: 'Room / piece type', of_style: 'Style', of_wood: 'Preferred material', of_finish: 'Preferred finish',
  of_fabric: 'Upholstery (sofas & corners)', of_size: 'Sizes (if known)', of_notes: 'Notes',
  of_size_ph: 'Example: wardrobe 240 cm wide × 260 cm high',
  of_notes_ph: 'Any other details: a specific colour, a photo you want matched, delivery timing…',
  opt_later: 'I will decide with you', opt_modern: 'Modern', opt_neo: 'Neoclassical', opt_mix: 'Modern + Neoclassical mix',
  sum_title: 'Your order summary', sum_send: 'Send order on WhatsApp', sum_copy: 'Copy order summary',
  sum_note: 'No obligation at all — this is just the start of a conversation, and we will reply with details and the right sizes.',
  sec_how: 'How to order',
  step1_h: 'Choose the design', step1_p: 'Browse the collections — or send us a photo or an idea of your own.',
  step2_h: 'Chat on WhatsApp', step2_p: 'We fine-tune sizes, material and colour with you, and agree the production time honestly.',
  step3_h: 'Built in the workshop', step3_p: 'Your piece is built in natural beech with clean finishing, with photos sent during the work.',
  step4_h: 'Delivery & setup', step4_p: 'It arrives at your home, ready to use.',
  sec_faq: 'Frequently asked questions',
  faq1_q: 'Are these designs ready-made or custom?', faq1_a: 'Any design you like is built custom to your sizes, and you can change the colour, material and dimensions. Some of our own pieces are on display in the "Our own work" section.',
  faq2_q: 'What wood do you use?', faq2_a: 'Our base is steamed red beech for the frames and natural veneer for the finishes — materials that live long and take daily use.',
  faq3_q: 'Do you deliver to my governorate?', faq3_a: 'Yes — we ship to all governorates, right to your door.',
  faq4_q: 'How long does production take?', faq4_a: 'It depends on the piece and the size of the job; we tell you the exact time before we start — and send photos during production.',
  faq5_q: 'Can I send a photo for you to build?', faq5_a: 'Of course — send the photo on WhatsApp and we will build it in the sizes and material that suit you.',
  foot_tag: 'Fine furniture, made to measure', foot_ship: 'Delivery to all governorates — Egyptian made with natural materials',
  stamp_top: 'CRAFT', stamp_brand: 'ELHAMD', stamp_line: 'Every piece that leaves our workshop carries our mark',
  badge_own: 'Our own work', sh_cat: 'Category', sh_style: 'Style', sh_mat: 'Material', sh_custom: 'Customization',
  sh_custom_v: 'Adjustable and custom-made to size and order — colour and material of your choice',
  sh_mats_gen: 'Materials available for building this piece with us: natural beech for frames, natural veneer or MDF and blockboard panels for fronts, and a matte duco, high-gloss oven duco or natural veneer finish — we will help you choose what suits your taste and use.',
  sh_mats_go: 'Explore materials & finishes', sh_wa: 'Order it on WhatsApp', sh_zoom: 'View enlarged',
  sh_hint: 'Swipe left and right to move between the piece photos — tap the photo to enlarge.',
  mm_feats: 'Key features', mm_wa: 'Order custom with this material on WhatsApp'
}};

/* تفعيل تبادل الصور عند أول حركة فأرة حقيقية (اللمس لا يفعّله) */
window.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') document.body.classList.add('has-mouse');
}, { passive: true, once: true });

/* ===== زر رجوع أندرويد: التنقّل داخل الموقع بدل الخروج منه ===== */
var navCount = { cat: 0, sheet: 0, viewer: 0, mat: 0, drawer: 0 };
function navPush(layer) { try { history.pushState({ elhamd: layer }, ''); } catch (e) {} navCount[layer]++; }
function navBackOr(layer, fn) { if (navCount[layer] > 0) { history.back(); } else { fn(); } }
function topLayer() {
  if (viewer.classList.contains('open')) return 'viewer';
  if (matModal.classList.contains('open')) return 'mat';
  if (sheet.classList.contains('open')) return 'sheet';
  if (drawer.classList.contains('open')) return 'drawer';
  if (document.body.dataset.view === 'cat') return 'cat';
  return null;
}
function closeLayer(l) {
  if (l === 'viewer') closeViewer();
  else if (l === 'mat') closeMatModal();
  else if (l === 'sheet') closeSheet();
  else if (l === 'drawer') closeDrawer();
  else if (l === 'cat') closeCat();
}
window.addEventListener('popstate', function () {
  var l = topLayer();
  if (l) { closeLayer(l); if (navCount[l] > 0) navCount[l]--; }
  else { navCount = { cat: 0, sheet: 0, viewer: 0, mat: 0, drawer: 0 }; }
});

/* ===== 12) التهيئة ===== */
$('#of-style').onchange = renderSummary;
$('#of-size').oninput = renderSummary;
$('#of-notes').oninput = renderSummary;
buildDrawerCats();
buildTiles();
buildFeat();
buildCatalog();
buildCatChips();
buildMats();
buildPicker();
buildOrder();
setStaticWA();
applyLangStatics();
observeRv();
initMotion();
