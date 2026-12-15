import { layout, pic, icon, motif, btn, leadBtn, linkArrow, eyebrow, url, money, num, esc, pageHero, leadSection, imgLarge, leadForm } from '../lib.mjs';
import { SITE, PROMOS, PROMO_NOTE, INFRA, DISTANCES, HOUSES, KEY_FACTS, DEV_STATS, AWARDS, ENERGY_SOURCES, TECH, FAQ, GALLERY, ARTICLES, NEWS_TO_PROGRESS } from '../content.mjs';
import { housesHtml, progressCard, paymentCards, promoCards, faqHtml, faqLd } from './shared.mjs';

/* ---------------- About ---------------- */
export function about({ flats }) {
  const body = `${pageHero({
    title: 'Gravity Park — оточений лісом у місті',
    lead: 'Перший енергонезалежний житловий комплекс від «Креатор-Буд». На території — власний ТРЦ з супермаркетом, ресторан, SPA-зона з басейном, школа з дитячим садочком та багато іншого.',
    crumbs: [{ label: 'Про комплекс' }], eyebrowText: 'Про комплекс', media: 4523,
    actions: btn('Обрати квартиру', 'flats/', { cls: 'btn--green' }) + leadBtn('Записатися на зустріч', { cls: 'btn--ghost-light', subject: 'Запис на зустріч (про комплекс)' })
  })}
<section class="section section--tight">
  <div class="container">
    <div class="band reveal">${KEY_FACTS.map((k) => `<div><strong>${k.value}</strong><span>${k.label}</span></div>`).join('')}</div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="container">
    <div class="split-media">
      <div class="media-frame media-frame--arch reveal">${pic(4525, { alt: 'Gravity Park у гармонії з природою', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
      <div class="reveal" style="--d:.1s">
        ${eyebrow('Концепція')}
        <h2 class="mt-2">У гармонії з природою</h2>
        <p class="lead mt-2">Концепцію Gravity Park розроблено архітектурною компанією Archimatika з акцентом на поєднанні природного середовища та сучасних технологій.</p>
        <p class="mt-2 muted">Стіни будинків зводяться з керамоблоку та цегли, в оздобленні застосовуються натуральні кольори й екологічні матеріали. Зі своїх вікон та з терас мешканці спостерігатимуть дорослі дерева, що оточують дитячі майданчики, зони тихого відпочинку та мережу прогулянкових алей у лісопарковій зоні.</p>
        <div class="mt-3 flex wrap gap-2">${linkArrow('Технології будівництва', 'technology/')}${linkArrow('Галерея', 'gallery/')}</div>
      </div>
    </div>
  </div>
</section>
<section class="section section--paper" id="infrastructure">
  <div class="container">
    <div class="section-head section-head--split reveal"><div>${eyebrow('Інфраструктура')}<h2 class="mt-2">Усе для життя — в межах комплексу</h2></div><p class="lead">Природа, освіта, покупки, спорт і відпочинок — без потреби їхати через усе місто.</p></div>
    <div class="infra reveal">${INFRA.map((it) => `<div class="infra__item"><span class="infra__icon">${icon(it.icon)}</span><span class="infra__kicker">${it.kicker}</span><h3>${it.title}</h3><p>${it.text}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section" id="location">
  <div class="container">
    <div class="split-media split-media--reverse">
      <div class="media-frame media-frame--tall reveal">${pic(5395, { alt: 'Природа навколо ЖК Gravity Park', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
      <div class="reveal" style="--d:.1s">
        ${eyebrow('Розташування')}
        <h2 class="mt-2">Оточений лісом у місті</h2>
        <p class="lead mt-2">Мешканці матимуть прямий вихід до паркової зони та озера «Верховина», до якого вестимуть бігові та велодоріжки з території комплексу.</p>
        <p class="mt-2 muted">У ЖК будуть власні футбольні, баскетбольні й волейбольні майданчики, а на даху паркінгу заплановані тенісні корти.</p>
        <ul class="distances" role="list">${DISTANCES.map((d) => `<li class="distance"><span class="distance__name">${icon(d.icon)}${d.name}</span><span class="distance__val">${d.value}<small>${d.unit}</small></span></li>`).join('')}</ul>
        <a class="link-arrow" href="${SITE.mapLink}" target="_blank" rel="noopener"><span>Відкрити в Google Maps</span>${icon('arrow-up-right')}</a>
      </div>
    </div>
  </div>
</section>
<section class="section section--dark">
  <div class="container">
    <div class="split-media">
      <div class="reveal">
        ${eyebrow('Тариф Free Watt')}
        <h2 class="mt-2">2,30 грн / кВт⋅год — світло за кращою ціною</h2>
        <p class="lead mt-2">Це майже в два рази дешевше, ніж вартість світла для населення в інших житлових комплексах. А у разі відключень комплекс працює автономно.</p>
        <div class="mt-3">${btn('Як працює енергонезалежність', 'energy/', { cls: 'btn--green' })}</div>
      </div>
      <div class="media-frame reveal" style="--d:.1s">${pic(5226, { alt: 'Тариф Free Watt у ЖК Gravity Park', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head section-head--split reveal"><div>${eyebrow('Статус будинків')}<h2 class="mt-2">Будинки комплексу</h2></div><p class="lead">Чотири будинки вже введено в експлуатацію. Для інших — початок будівництва та плановий термін здачі.</p></div>
    <div class="reveal">${housesHtml()}</div>
    <div class="mt-3 flex wrap gap-2">${linkArrow('Генеральний план', 'general-plan/')}${linkArrow('Хід будівництва', 'construction/')}</div>
  </div>
</section>
${leadSection()}`;
  return layout({
    title: 'Про комплекс — інфраструктура, локація, будинки',
    description: 'ЖК Gravity Park — перший енергонезалежний житловий комплекс від «Креатор-Буд» у Святошинському районі Києва: власна школа, садок, ТРЦ, SPA, озеро «Верховина» поруч.',
    path: 'about/', current: 'about/', body, ogImage: 4523
  });
}

/* ---------------- Energy / Free Watt ---------------- */
export function energy() {
  const rows = [
    { img: 5211, t: 'Більше світла за менші гроші', p: ['Для мешканців житлового комплексу вартість світла — лише 2,30 грн/кВт⋅год. Це майже вдвічі дешевше, ніж стандартна вартість електроенергії для населення.'] },
    { img: 5208, t: 'Енергія від сонця', p: ['Дешевший тариф став можливим завдяки сонячним панелям Jinko та залізофосфатним акумуляторам, які дозволяють виробляти та накопичувати власну енергію.', 'Система зменшує споживання електроенергії з мережі та гарантує стабільне живлення навіть під час пікових навантажень.'] },
    { img: 5209, t: 'Безкоштовне освітлення у спільних просторах', p: ['Жителі не сплачують за електроенергію у місцях загального користування — під’їздах, коридорах, паркінгах і ліфтах. Це освітлення повністю забезпечується енергією, яку комплекс виробляє вдень.'] }
  ];
  const body = `${pageHero({
    title: 'Тариф Free Watt: світло за кращою ціною',
    lead: 'У Gravity Park діє спеціальна програма постачання електроенергії — тариф «ФРІ ВАТ». А сам комплекс — перший енергонезалежний ЖК від «Креатор-Буд».',
    crumbs: [{ label: 'Тариф Free Watt' }], eyebrowText: 'Енергонезалежність', media: 5412
  })}
<section class="section section--tight">
  <div class="container">
    <div class="energy__grid">
      <div class="tariff reveal">
        <span class="tariff__sun"></span>
        <p class="tariff__label">Тариф для мешканців</p>
        <div class="tariff__value"><strong>2,30</strong><span>грн / кВт⋅год</span></div>
        <p class="tariff__note">Це в два рази дешевше, ніж вартість світла для населення в інших житлових комплексах. Денна та нічна ставки однакові.</p>
      </div>
      <div class="reveal" style="--d:.1s">
        ${eyebrow('Як підключитися')}
        <h2 class="mt-2">Придбайте житло — і тариф діє автоматично</h2>
        <p class="lead mt-2">Підключення відбувається автоматично, без заяв і додаткових дій, з моменту заселення у нові будинки.</p>
        <p class="mt-2 muted">Вартість за тарифом може змінюватися, але завжди буде нижчою, ніж стандартна вартість для населення. Про можливі зміни мешканці отримуватимуть повідомлення від керуючої компанії.</p>
        <div class="mt-3 flex wrap gap-1">${btn('Обрати квартиру', 'flats/')}${leadBtn('Консультація', { cls: 'btn--ghost', subject: 'Консультація: Free Watt' })}</div>
      </div>
    </div>
  </div>
</section>
<section class="section section--paper">
  <div class="container"><div class="feature-rows">
    ${rows.map((r, i) => `<div class="frow reveal">
      <div class="frow__media media-frame">${pic(r.img, { alt: r.t, sizes: '(min-width:960px) 45vw, 100vw' })}</div>
      <div><span class="frow__num">0${i + 1}</span><h2>${r.t}</h2>${r.p.map((x) => `<p>${x}</p>`).join('')}</div>
    </div>`).join('')}
  </div></div>
</section>
<section class="section section--dark">
  <div class="container">
    <div class="energy__grid">
      <div class="reveal">
        ${eyebrow('Перший енергонезалежний ЖК')}
        <h2 class="mt-2">Світло, ліфти та безпека — навіть під час відключень</h2>
        <p class="lead mt-2">У разі відключень комплекс продовжує працювати автономно: житло має світло, стабільно функціонують ліфти, системи безпеки, освітлення та інші важливі сервіси.</p>
        <p class="mt-2" style="color:#aebbd9">З кожною новою чергою будівництва система енергозабезпечення розширюється, додаються нові акумулятори, що підвищують рівень енергонезалежності комплексу.</p>
        <ul class="sources" role="list">${ENERGY_SOURCES.map((s) => `<li class="source"><span class="source__icon">${icon(s.icon)}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></li>`).join('')}</ul>
      </div>
      <div class="media-frame media-frame--tall reveal" style="--d:.1s">${pic(5982, { alt: 'Енергонезалежний ЖК Gravity Park', sizes: '(min-width:1000px) 45vw, 100vw' })}</div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="split-media">
      <div class="media-frame reveal">${pic(3811, { alt: 'Сонячні панелі в ЖК Gravity Park', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
      <div class="reveal" style="--d:.1s">
        ${eyebrow('Як ми досягаємо енергонезалежності')}
        <h2 class="mt-2">Сонячна енергія</h2>
        <p class="lead mt-2">Сонячні панелі Jinko разом з інверторами та акумуляторами DEYE — відновлюване джерело енергії, що не тільки зменшує залежність від традиційних електромереж, але й значно знижує вуглецевий слід.</p>
        <p class="mt-2 muted">А ще вироблена у житловому комплексі енергія дозволяє значно зменшити вартість світла для мешканців.</p>
        <div class="award mt-3"><span class="award__icon">${icon('award')}</span><div><strong>IBUILD 2026 — «Енергонезалежний житловий комплекс»</strong><span>Відзнака Ukrainian Special Building Awards</span></div></div>
      </div>
    </div>
  </div>
</section>
${leadSection({ title: 'Хочете жити зі світлом і платити менше?', text: 'Запишіться на зустріч — розповімо про енергосистему комплексу, покажемо будинки та підберемо квартиру.', subject: 'Запис на зустріч (Free Watt)' })}`;
  return layout({
    title: 'Тариф Free Watt і енергонезалежність — 2,30 грн/кВт⋅год',
    description: 'Тариф Free Watt у ЖК Gravity Park — 2,30 грн/кВт⋅год, майже вдвічі дешевше. Сонячні панелі Jinko, акумулятори DEYE, автономна робота під час відключень.',
    path: 'energy/', current: 'energy/', body, ogImage: 5412
  });
}

/* ---------------- Technology ---------------- */
export function technology() {
  const body = `${pageHero({
    title: 'Технології будівництва',
    lead: 'Архітектурно-технічні рішення та важливі характеристики будинків: конструктив, висота стель, опорядження та система опалення.',
    crumbs: [{ label: 'Технології будівництва' }], eyebrowText: 'Як ми будуємо'
  })}
<section class="section section--tight">
  <div class="container">
    <div class="band reveal">
      <div><strong>Моноліт</strong><span>монолітно-каркасна технологія</span></div>
      <div><strong>250 мм</strong><span>керамоблок зовнішніх стін</span></div>
      <div><strong>до 3,9 м</strong><span>висота стель</span></div>
      <div><strong>Автономне</strong><span>опалення з даховими котельнями</span></div>
    </div>
  </div>
</section>
<section class="section" style="padding-top:2rem">
  <div class="container"><div class="feature-rows">
    ${TECH.map((t, i) => `<div class="frow reveal">
      <div class="frow__media media-frame">${pic(t.img, { alt: t.title, sizes: '(min-width:960px) 45vw, 100vw' })}</div>
      <div><span class="frow__num">0${i + 1} / 0${TECH.length}</span><h2>${t.title}</h2>${t.paras.map((p) => `<p>${p}</p>`).join('')}
      <div class="facts-row">${t.facts.map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join('')}</div></div>
    </div>`).join('')}
  </div></div>
</section>
${leadSection({ title: 'Подивіться якість будівництва на власні очі', text: 'Запишіться на зустріч у відділі продажів — покажемо збудовані будинки, місця загального користування та будівельний майданчик.' })}`;
  return layout({
    title: 'Технології будівництва — конструктив, стелі, опалення',
    description: 'Монолітно-каркасні будинки, керамоблок 250 мм, утеплення мінватою 150 мм, стелі до 3,9 м, енергоефективні вікна та автономне опалення в ЖК Gravity Park.',
    path: 'technology/', current: 'technology/', body, ogImage: 1317
  });
}

/* ---------------- General plan ---------------- */
export function generalPlan() {
  const body = `${pageHero({
    title: 'Генеральний план',
    lead: 'Будинки середньої поверховості серед зелені Святошинського району. Натисніть на план, щоб розглянути його детальніше.',
    crumbs: [{ label: 'Генеральний план' }], eyebrowText: 'Gravity Park'
  })}
<section class="section section--tight">
  <div class="container">
    <button class="genplan reveal" type="button" data-lb-single="${imgLarge(5893)}" aria-label="Збільшити генеральний план" style="display:block;width:100%;padding:0;border:0">
      ${pic(5893, { alt: 'Генеральний план ЖК Gravity Park', sizes: '100vw', priority: true })}
      <span class="btn btn--white btn--sm genplan__hint">${icon('zoom')}<span>Збільшити</span></span>
    </button>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="section-head section-head--split reveal"><div>${eyebrow('Статус будинків')}<h2 class="mt-2">Що вже збудовано і що будується</h2></div><p class="lead">Акції черги deluxe діють у тому числі в уже збудованих будинках.</p></div>
    <div class="reveal">${housesHtml()}</div>
    <div class="mt-4 flex wrap gap-1">${btn('Обрати квартиру', 'flats/')}${btn('Хід будівництва', 'construction/', { cls: 'btn--ghost' })}</div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head reveal">${eyebrow('Візуалізації')}<h2 class="mt-2">Комплекс з висоти</h2></div>
    <div class="masonry" data-gallery>${GALLERY.plan.ids.map((id) => `<a href="#" data-lb="${id}" aria-label="Відкрити зображення">${pic(id, { alt: 'Візуалізація ЖК Gravity Park', sizes: '(min-width:1100px) 33vw, (min-width:640px) 50vw, 100vw' })}</a>`).join('')}</div>
  </div>
</section>
${leadSection()}`;
  return layout({
    title: 'Генеральний план ЖК Gravity Park',
    description: 'Генеральний план ЖК Gravity Park на Берестейському проспекті, 139: будинки, територія та статус будівництва кожного будинку.',
    path: 'general-plan/', current: 'general-plan/', body, ogImage: 5893
  });
}

/* ---------------- Gallery ---------------- */
export function gallery() {
  const tabs = Object.entries(GALLERY);
  const body = `${pageHero({
    title: 'Галерея',
    lead: 'Зі своїх вікон та з терас мешканці спостерігатимуть дорослі дерева, що оточують дитячі майданчики, зони тихого відпочинку та мережу прогулянкових алей у лісопарковій зоні.',
    crumbs: [{ label: 'Галерея' }], eyebrowText: 'Gravity Park'
  })}
<section class="section section--tight">
  <div class="container" data-tabs>
    <div class="tabs" role="tablist" aria-label="Категорії галереї" style="margin-bottom:2rem">
      ${tabs.map(([k, g], i) => `<button class="tab" role="tab" id="gt-${k}" aria-controls="gp-${k}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${g.label} <span class="muted">· ${g.ids.length}</span></button>`).join('')}
    </div>
    ${tabs.map(([k, g], i) => `<div role="tabpanel" id="gp-${k}" aria-labelledby="gt-${k}"${i ? ' hidden' : ''}>
      <div class="masonry" data-gallery>${g.ids.map((id) => `<a href="#" data-lb="${id}" aria-label="Відкрити фото">${pic(id, { alt: `${g.label} — ЖК Gravity Park`, sizes: '(min-width:1100px) 33vw, (min-width:640px) 50vw, 100vw' })}</a>`).join('')}</div>
    </div>`).join('')}
  </div>
</section>
<section class="section section--paper section--tight">
  <div class="container">
    <div class="inline-cta">
      <div><h3>Хочете побачити все наживо?</h3><p>Запишіться на зустріч — покажемо збудовані будинки, двори та будівельний майданчик.</p></div>
      <div class="inline-cta__actions">${leadBtn('Записатися на зустріч', { cls: 'btn--green', subject: 'Запис на зустріч (галерея)' })}${btn('Хід будівництва', 'construction/', { cls: 'btn--ghost-light' })}</div>
    </div>
  </div>
</section>`;
  return layout({
    title: 'Галерея — фото та візуалізації',
    description: 'Фото та візуалізації ЖК Gravity Park: екстер’єр, благоустрій, інфраструктура та генеральний план.',
    path: 'gallery/', current: 'gallery/', body, ogImage: 5380
  });
}

/* ---------------- Construction ---------------- */
export function construction({ progress }) {
  const [latest, ...rest] = progress;
  const body = `${pageHero({
    title: 'Хід будівництва',
    lead: 'Щомісячні фотозвіти з будівельного майданчика Gravity Park. Щоб побачити будівництво на власні очі, чекаємо вас у відділі продажу.',
    crumbs: [{ label: 'Хід будівництва' }], eyebrowText: 'Будуємо відкрито',
    actions: leadBtn('Записатися на огляд будівництва', { subject: 'Огляд будівництва', ic: 'calendar' }) + `<a class="btn btn--ghost" href="${SITE.socials.youtube}" target="_blank" rel="noopener">${icon('youtube')}<span>Відеозвіти на YouTube</span></a>`
  })}
<section class="section section--tight">
  <div class="container">
    <div class="section-head reveal" style="margin-bottom:2rem">${eyebrow('2026 рік')}<h2 class="mt-2">Фотозвіти</h2></div>
    <div class="progress-grid">
      <div class="reveal progress-grid__lead">${progressCard(latest, { large: true })}</div>
      ${rest.map((p, i) => `<div class="reveal" style="--d:${(i % 3) * 0.06}s">${progressCard(p)}</div>`).join('')}
    </div>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="section-head section-head--split reveal"><div>${eyebrow('Статус будинків')}<h2 class="mt-2">Терміни по кожному будинку</h2></div><p class="lead">${linkArrow('Відеозвіт за листопад 2026: стан робіт по будинках', 'news/videozvit-z-budivnictva-zk-gravity-park-vid-kreator-bud-u-listopadi-2026/')}</p></div>
    <div class="reveal">${housesHtml()}</div>
  </div>
</section>
${leadSection({ title: 'Запишіться на огляд будівництва', subject: 'Огляд будівництва', text: 'Покажемо будинки, що вже введені в експлуатацію, та майданчик, де триває будівництво.' })}`;
  return layout({
    title: 'Хід будівництва — фотозвіти 2026',
    description: 'Актуальний хід будівництва ЖК Gravity Park: щомісячні фотозвіти, статус та терміни здачі кожного будинку.',
    path: 'construction/', current: 'construction/', body, ogImage: latest.photos[0]
  });
}

export function constructionDetail(p, { progress }) {
  const idx = progress.indexOf(p);
  const prev = progress[idx + 1]; const next = progress[idx - 1];
  const body = `${pageHero({
    title: `Хід будівництва: ${p.title.toLowerCase()}`,
    lead: `Актуальний статус будівництва житлового комплексу Gravity Park станом на ${p.title.toLowerCase().replace(' 2026', '')} 2026 року. Опубліковано ${p.date}.`,
    crumbs: [{ label: 'Хід будівництва', href: 'construction/' }, { label: p.title }], eyebrowText: 'Фотозвіт'
  })}
<section class="section section--tight">
  <div class="container">
    <div class="masonry" data-gallery>
      ${p.photos.map((id, i) => `<a href="#" data-lb="${id}" aria-label="Відкрити фото ${i + 1}">${pic(id, { alt: `Будівництво ЖК Gravity Park, ${p.title}, фото ${i + 1}`, sizes: '(min-width:1100px) 33vw, (min-width:640px) 50vw, 100vw', priority: i < 2 })}</a>`).join('')}
    </div>
    ${p.totalPhotos > p.photos.length ? `<p class="small muted mt-2">Показано ${p.photos.length} основних фото з ${p.totalPhotos}. Повний фотоархів — у відділі продажу та на наших сторінках у соцмережах.</p>` : ''}
    <div class="flex between wrap gap-2 mt-4">
      ${prev ? `<a class="btn btn--ghost" href="${url(`construction/${prev.slug}/`)}">${icon('arrow-left')}<span>${prev.title}</span></a>` : '<span></span>'}
      ${next ? `<a class="btn btn--ghost" href="${url(`construction/${next.slug}/`)}"><span>${next.title}</span>${icon('arrow')}</a>` : btn('Усі звіти', 'construction/', { cls: 'btn--ghost' })}
    </div>
  </div>
</section>
${leadSection({ title: 'Побачте будівництво на власні очі', subject: 'Огляд будівництва', text: 'Чекаємо вас у відділі продажу за адресою: просп. Берестейський, 139.' })}`;
  return layout({
    title: `Хід будівництва — ${p.title}`,
    description: `Фотозвіт з будівництва ЖК Gravity Park станом на ${p.title.toLowerCase()} року.`,
    path: `construction/${p.slug}/`, current: 'construction/', body, ogImage: p.photos[0]
  });
}

/* ---------------- Terms & promos ---------------- */
export function terms() {
  const steps = [
    ['Оберіть квартиру', 'Скористайтеся каталогом з фільтрами або попросіть менеджера підібрати варіанти під ваш запит.'],
    ['Зустріньтеся у відділі продажу', 'Подивіться проєкт, будинки, документи та будівельний майданчик на просп. Берестейському, 139.'],
    ['Укладіть договір', 'Оберіть 100% оплату зі знижкою або розтермінування з першим внеском від 30%.']
  ];
  const body = `${pageHero({
    title: 'Акції та умови придбання',
    lead: 'У Gravity Park діють умови придбання нерухомості в розтермінування або при повній оплаті. Обирайте вигідніший для вас варіант — і користуйтеся чинними акціями.',
    crumbs: [{ label: 'Акції та умови' }], eyebrowText: 'Умови придбання', media: 5983
  })}
<section class="section">
  <div class="container">
    <div class="section-head section-head--split reveal"><div>${eyebrow('Чинні акції')}<h2 class="mt-2">Спеціальні пропозиції до 31 січня 2027</h2></div><p class="lead">Акції діють у будинках черги deluxe, включно з уже збудованими будинками.</p></div>
    ${promoCards()}
    <p class="small muted mt-3">${PROMO_NOTE}</p>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="section-head section-head--split reveal"><div>${eyebrow('Способи оплати')}<h2 class="mt-2">100% оплата чи розтермінування</h2></div><p class="lead">При 100% оплаті ви можете скористатися чинними акціями. Обравши розтермінування, сплачуєте перший внесок, а залишок — рівними платежами.</p></div>
    ${paymentCards()}
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="split-media">
      <div class="reveal">
        ${eyebrow('Нерухомість від забудовника')}
        <h2 class="mt-2">Найкраще житло від надійного забудовника</h2>
        <p class="lead mt-2">Як розтермінування, так і 100% оплата мають свої переваги. Який би спосіб ви не обрали, можете бути впевнені, що отримаєте житло від надійного забудовника з досвідом будівництва у Тернополі, Львові та Києві.</p>
        <div class="mt-3 flex wrap gap-2">${linkArrow('Документи та дозволи', 'documents/')}${linkArrow('Про забудовника', 'developer/')}</div>
      </div>
      <div class="media-frame reveal" style="--d:.1s;background:var(--paper)">${pic(5413, { alt: 'Нерухомість від забудовника «Креатор-Буд»', sizes: '(min-width:960px) 45vw, 100vw', cls: 'contain' })}</div>
    </div>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="section-head reveal">${eyebrow('Як купити')}<h2 class="mt-2">Три кроки до власної квартири</h2></div>
    <ol class="steps reveal">${steps.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
    <div class="mt-4 flex wrap gap-1">${btn('Обрати квартиру', 'flats/')}${leadBtn('Розрахувати вартість', { cls: 'btn--ghost', subject: 'Розрахунок вартості (умови)' })}</div>
  </div>
</section>
${leadSection({ title: 'Розрахуємо вартість з урахуванням акцій', subject: 'Розрахунок вартості', text: 'Залиште контакти — менеджер підготує розрахунок для 100% оплати та розтермінування і відповість на запитання.' })}`;
  return layout({
    title: 'Акції та умови придбання — знижка 11%, розтермінування',
    description: 'Умови придбання в ЖК Gravity Park: знижка 11% при 100% оплаті, акційне розтермінування на 3 роки з першим внеском від 30%, 15% знижки на паркомісця.',
    path: 'terms/', current: 'terms/', body, ogImage: 5983
  });
}

/* ---------------- News ---------------- */
function newsHref(n) {
  if (NEWS_TO_PROGRESS[n.slug]) return `construction/${NEWS_TO_PROGRESS[n.slug]}/`;
  return `news/${n.slug}/`;
}
export function newsCard(n) {
  return `<a class="ncard" href="${url(newsHref(n))}" data-cat="${n.promo ? 'promo' : 'news'}">
  <span class="ncard__media">${pic(n.img, { alt: n.title, sizes: '(min-width:1100px) 33vw, (min-width:700px) 50vw, 100vw' })}${n.promo ? '<span class="badge badge--promo">Акція</span>' : ''}</span>
  <span class="ncard__date">${n.date}</span>
  <span class="ncard__title">${n.title}</span>
</a>`;
}
export function newsList({ news }) {
  const body = `${pageHero({ title: 'Новини та акції', lead: 'Будьте в курсі свіжих новин, актуальних акцій та звітів з будівництва житлового комплексу.', crumbs: [{ label: 'Новини та акції' }], eyebrowText: 'Gravity Park' })}
<section class="section section--tight">
  <div class="container" data-news-filter>
    <div class="filter-tabs" role="group" aria-label="Фільтр новин">
      <button class="chip is-active" type="button" data-cat-btn="all" aria-pressed="true">Усі</button>
      <button class="chip" type="button" data-cat-btn="promo" aria-pressed="false">Акції</button>
      <button class="chip" type="button" data-cat-btn="news" aria-pressed="false">Новини</button>
    </div>
    <div class="news-grid">${news.map((n) => `<div class="reveal" data-cat="${n.promo ? 'promo' : 'news'}">${newsCard(n)}</div>`).join('')}</div>
    <div class="inline-cta mt-5">
      <div><h3>Новини першими — у Telegram</h3><p>Актуальні акції, новини будівництва та переваги житлових комплексів «Креатор-Буд».</p></div>
      <div class="inline-cta__actions"><a class="btn btn--green" href="${SITE.socials.telegram}" target="_blank" rel="noopener">${icon('telegram')}<span>Telegram-канал</span></a><a class="btn btn--ghost-light" href="${SITE.telegramBot}" target="_blank" rel="noopener"><span>Бот-помічник</span></a></div>
    </div>
  </div>
</section>`;
  return layout({ title: 'Новини та акції', description: 'Новини, акції та спеціальні пропозиції ЖК Gravity Park від «Креатор-Буд».', path: 'news/', current: 'news/', body, ogImage: news[0].img });
}

export function article(n, { news }) {
  const a = ARTICLES[n.slug];
  const fillLinks = (h) => h.replace(/\{news:([^}]+)\}/g, (_, s) => url(`news/${s}/`));
  const others = news.filter((x) => x.slug !== n.slug).slice(0, 3);
  const isPromo = n.promo;
  const body = `<section class="page-hero">
  ${motif('page-hero__deco', 'mono')}
  <div class="container container--narrow"><div class="page-hero__inner">
    <nav class="breadcrumbs" aria-label="Навігаційний ланцюжок"><ol><li><a href="${url('')}">Головна</a></li><li><a href="${url('news/')}">Новини та акції</a></li><li aria-current="page">${isPromo ? 'Акція' : 'Новина'}</li></ol></nav>
    <div class="flex wrap gap-1 items-center">${isPromo ? '<span class="badge badge--promo">Акція</span>' : '<span class="badge">Новина</span>'}<span class="small muted">${n.date}</span></div>
    <h1 style="max-width:none;font-size:clamp(2rem,1.4rem + 2.4vw,3.4rem)">${n.title}</h1>
    <p class="lead">${a.lead}</p>
  </div></div>
</section>
<section class="section section--tight">
  <div class="container container--narrow">
    ${a.archived ? `<div class="award" style="margin-bottom:2rem;background:var(--blue-50)"><span class="award__icon">${icon('info')}</span><div><span style="color:var(--ink)">${fillLinks(a.archived)}</span></div></div>` : ''}
    ${a.video ? `<div class="media-frame media-frame--wide" style="aspect-ratio:16/9;margin-bottom:2rem" data-yt="${a.video}"><button type="button" class="yt-btn" aria-label="Відтворити відео" style="position:absolute;inset:0;display:grid;place-items:center;width:100%">${pic(n.img, { alt: n.title, sizes: '(min-width:900px) 880px, 100vw' })}<span class="pcard__go" style="position:absolute;width:76px;height:76px;background:var(--green);color:var(--blue-950)">${icon('play')}</span></button></div>`
      : `<div class="media-frame media-frame--wide" style="margin-bottom:2rem">${pic(n.img, { alt: n.title, sizes: '(min-width:900px) 880px, 100vw', priority: true })}</div>`}
    <div class="prose">${fillLinks(a.html)}</div>
    ${a.gallery ? `<div class="masonry mt-4" data-gallery>${a.gallery.map((id) => `<a href="#" data-lb="${id}" aria-label="Відкрити фото">${pic(id, { alt: 'Нагородження IBUILD 2026', sizes: '(min-width:640px) 50vw, 100vw' })}</a>`).join('')}</div>` : ''}
    ${a.note ? `<p class="xs muted mt-3">${a.note}</p>` : ''}
    <div class="inline-cta mt-4">
      <div><h3>${isPromo ? 'Скористайтеся пропозицією' : 'Маєте запитання?'}</h3><p>${isPromo ? 'Менеджер розрахує вартість обраної квартири з урахуванням акції.' : 'Менеджер відділу продажів проконсультує та запросить на зустріч.'}</p></div>
      <div class="inline-cta__actions">${leadBtn(isPromo ? 'Отримати розрахунок' : 'Консультація', { cls: 'btn--green', subject: `Стаття: ${n.title}` })}<a class="btn btn--ghost-light" href="${SITE.telegramBot}" target="_blank" rel="noopener">${icon('telegram')}<span>Telegram-бот</span></a></div>
    </div>
    <p class="small muted mt-3">Актуальні акції та новини будівництва — у нашому <a class="accent-green" style="text-decoration:underline" href="${SITE.socials.telegram}" target="_blank" rel="noopener">Telegram-каналі</a>.</p>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="flex between items-center wrap gap-2" style="margin-bottom:2rem"><h2>Інші новини</h2>${linkArrow('Усі новини', 'news/')}</div>
    <div class="news-grid">${others.map(newsCard).join('')}</div>
  </div>
</section>`;
  return layout({
    title: n.title, description: a.lead.slice(0, 200), path: `news/${n.slug}/`, current: 'news/', body, ogImage: n.img,
    jsonld: { '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.title, image: [SITE.domain + `/assets/img/u${n.img}-1280.webp`], publisher: { '@type': 'Organization', name: '«Креатор-Буд»' } }
  });
}

/* ---------------- Documents ---------------- */
export function documents({ documents: docs }) {
  const groups = [
    ['Дозволи на будівництво', docs.filter((d) => /Дозвіл|Ліцензія/.test(d.title))],
    ['Сертифікати про завершення та введення в експлуатацію', docs.filter((d) => /Сертифікат/.test(d.title))],
    ['Зразки договорів', docs.filter((d) => /договору/.test(d.title))]
  ];
  const variants = { 'ГП-ФК': 'Варіант через фінансову компанію', 'ГП-дериватив': 'Варіант з деривативом', 'ГП-договір-про-порядок': 'Договір про порядок розрахунків' };
  const docItem = (d) => {
    const file = decodeURIComponent(d.url.split('/').pop()).replace('.pdf', '');
    const sub = variants[file];
    return `<a class="doc" href="${esc(d.url)}" target="_blank" rel="noopener">
      <span class="doc__icon">PDF</span>
      <span><span class="doc__title" style="display:block">${d.title}${sub ? ` <span class="muted" style="font-weight:500">— ${sub}</span>` : ''}</span><span class="doc__date" style="display:block">${d.date}</span></span>
      <span class="doc__go">${icon('download')}</span>
    </a>`;
  };
  const body = `${pageHero({
    title: 'Документи',
    lead: 'Ключові дозвільні документи, на підставі яких здійснюється будівництво житлового комплексу Gravity Park. Розширений пакет документів менеджери завжди готові надати для ознайомлення у відділі продажів.',
    crumbs: [{ label: 'Документи' }], eyebrowText: 'Прозорість'
  })}
<section class="section section--tight">
  <div class="container container--narrow">
    ${groups.filter(([, l]) => l.length).map(([t, l]) => `<div class="doc-group reveal"><h2>${t}</h2><div class="docs">${l.map(docItem).join('')}</div></div>`).join('')}
    <div class="inline-cta mt-5">
      <div><h3>Потрібен повний пакет документів?</h3><p>Ознайомтеся з ним у відділі продажів — менеджер відповість на всі юридичні запитання.</p></div>
      <div class="inline-cta__actions">${leadBtn('Записатися на зустріч', { cls: 'btn--green', subject: 'Документи: ознайомлення' })}</div>
    </div>
  </div>
</section>`;
  return layout({
    title: 'Документи — дозволи, сертифікати, договори',
    description: 'Дозволи на будівельні роботи, сертифікати про завершення будівництва та введення в експлуатацію, ліцензія генпідрядника та зразки договорів ЖК Gravity Park.',
    path: 'documents/', current: 'documents/', body
  });
}

/* ---------------- Developer ---------------- */
export function developer() {
  const body = `${pageHero({
    title: '«Креатор-Буд» — створюємо досконале житло з 2006 року',
    lead: 'Вертикально інтегрований холдинг повного циклу. За роки роботи на ринку нерухомості України компанія зарекомендувала себе надійним партнером і забудовником, який завжди виконує зобов’язання.',
    crumbs: [{ label: 'Про забудовника' }], eyebrowText: 'Про забудовника', media: 1307
  })}
<section class="section section--tight">
  <div class="container"><div class="stats reveal">${DEV_STATS.map((s) => `<div class="stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}</div></div>
</section>
<section class="section" style="padding-top:2rem">
  <div class="container"><div class="feature-rows">
    <div class="frow reveal">
      <div class="frow__media media-frame media-frame--tall">${pic(1306, { alt: 'Майбутнє вже в проєкті', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
      <div><span class="frow__num">01</span><h2>Майбутнє вже в проєкті</h2><p>Підприємство «Креатор-Буд» сфокусоване на будівництві житлової та комерційної нерухомості, в портфелі компанії — понад 55 реалізованих проєктів.</p></div>
    </div>
    <div class="frow reveal">
      <div class="frow__media media-frame">${pic(5977, { alt: 'Якість будівництва «Креатор-Буд»', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
      <div><span class="frow__num">02</span><h2>Якість</h2><p>Компанія постійно підтримує високі стандарти будівництва та створює житлові комплекси для комфортного життя, використовуючи сучасні технології та найкращі будівельні матеріали, співпрацюючи з талановитими інженерами та архітектурними бюро.</p></div>
    </div>
    <div class="frow reveal">
      <div class="frow__media media-frame">${pic(5975, { alt: 'Комфорт у житлових комплексах «Креатор-Буд»', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
      <div><span class="frow__num">03</span><h2>Комфорт</h2><p>«Креатор-Буд» будує проєкти, у яких все необхідне знаходиться всередині будинків або на території ЖК, а вся додаткова інфраструктура розташована поруч. Від глобальної концепції до важливих дрібниць — все спрямовано на створення комфортного та щасливого життя мешканців.</p></div>
    </div>
  </div></div>
</section>
<section class="section section--dark">
  <div class="container">
    <div class="split-media">
      <div class="reveal">
        ${eyebrow('Визнання')}
        <h2 class="mt-2">Три нагороди премії IBUILD 2026</h2>
        <p class="lead mt-2">Ukrainian Special Building Awards — головна будівельна премія України. Нагороди відзначають роботу компанії на рівні девелопменту, реалізацію житлових проєктів і рішення для енергонезалежності.</p>
        <ul class="checklist mt-3" role="list">${AWARDS.map((a) => `<li>${icon('award')}<span><b style="color:#fff">${a.title}</b> — ${a.who}</span></li>`).join('')}</ul>
        <div class="mt-3">${linkArrow('Читати новину', 'news/kreator-bud-otrimav-tri-nagorodi-premiyi-ibuild-2026/')}</div>
      </div>
      <div class="media-frame reveal" style="--d:.1s">${pic(6191, { alt: 'Нагороди IBUILD 2026', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
    </div>
  </div>
</section>
<section class="section section--tight">
  <div class="container"><div class="inline-cta">
    <div><h3>Більше про компанію — на сайті «Креатор-Буд»</h3><p>Інші житлові та комерційні проєкти забудовника.</p></div>
    <div class="inline-cta__actions"><a class="btn btn--ghost-light" href="${SITE.developerSite}" target="_blank" rel="noopener"><span>kreator-bud.com</span>${icon('arrow-up-right')}</a>${btn('Квартири в Gravity Park', 'flats/', { cls: 'btn--green' })}</div>
  </div></div>
</section>`;
  return layout({
    title: 'Про забудовника «Креатор-Буд»',
    description: 'Нерухомість від «Креатор-Буд» — створюємо досконале житло з 2006 року: 55+ проєктів, понад 600 тис. м² введеного житла, 1000+ співробітників.',
    path: 'developer/', current: 'developer/', body, ogImage: 1307
  });
}

/* ---------------- Contacts ---------------- */
export function contacts() {
  const body = `${pageHero({ title: 'Контакти відділу продажів', lead: 'Чекаємо вас на зустріч: покажемо проєкт, документи, збудовані будинки та будівельний майданчик.', crumbs: [{ label: 'Контакти' }], eyebrowText: 'Відділ продажів' })}
<section class="section section--tight">
  <div class="container">
    <div class="location">
      <div class="reveal">
        <ul class="distances" role="list" style="margin-top:0">
          <li class="distance"><span class="distance__name">${icon('pin')}<span><span class="small muted" style="display:block">Адреса</span>${SITE.address}</span></span><a class="link-arrow" href="${SITE.mapLink}" target="_blank" rel="noopener" aria-label="Відкрити маршрут">${icon('arrow-up-right')}</a></li>
          <li class="distance"><span class="distance__name">${icon('phone')}<span><span class="small muted" style="display:block">Телефон</span><a href="${SITE.phoneHref}" style="font-size:1.3rem;font-weight:600">${SITE.phone}</a></span></span></li>
          <li class="distance"><span class="distance__name">${icon('mail')}<span><span class="small muted" style="display:block">E-mail</span><a href="mailto:${SITE.email}">${SITE.email}</a></span></span></li>
          <li class="distance"><span class="distance__name">${icon('clock')}<span><span class="small muted" style="display:block">Графік роботи</span>Пн–Пт: 09:30 — 18:30<br>Сб–Нд: 10:00 — 16:00</span></span></li>
          <li class="distance"><span class="distance__name">${icon('telegram')}<span><span class="small muted" style="display:block">Telegram</span><a href="${SITE.telegramBot}" target="_blank" rel="noopener">Бот-помічник «Креатор-Буд»</a> · <a href="${SITE.socials.telegram}" target="_blank" rel="noopener">канал</a></span></span></li>
        </ul>
        <div class="lead-box mt-3" style="box-shadow:var(--shadow)">
          <h3>Записатися на зустріч</h3>
          <p>Залиште контакти — узгодимо зручний для вас час.</p>
          ${leadForm({ id: 'contacts', subject: 'Запис на зустріч (контакти)', withEmail: true })}
        </div>
      </div>
      <div class="map-card reveal" style="--d:.1s;min-height:560px" data-map="${esc(SITE.mapEmbed)}" data-map-auto>
        <div class="map-card__placeholder"><p class="muted">Завантаження мапи…</p></div>
        <div class="map-card__label"><div><strong>${SITE.address}</strong><span>Відділ продажів ЖК Gravity Park</span></div><a class="btn btn--sm btn--primary" href="${SITE.mapLink}" target="_blank" rel="noopener">${icon('pin')}<span>Маршрут</span></a></div>
      </div>
    </div>
  </div>
</section>`;
  return layout({
    title: 'Контакти — відділ продажів',
    description: 'Відділ продажів ЖК Gravity Park: м. Київ, проспект Берестейський, 139. Тел. +38 (044) 294 80 44. Пн–Пт 09:30–18:30, Сб–Нд 10:00–16:00.',
    path: 'contacts/', current: 'contacts/', body,
    jsonld: {
      '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: 'Відділ продажів ЖК Gravity Park', telephone: '+380442948044', email: SITE.email,
      address: { '@type': 'PostalAddress', streetAddress: 'проспект Берестейський, 139', addressLocality: 'Київ', addressCountry: 'UA' },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:30', closes: '18:30' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '10:00', closes: '16:00' }
      ]
    }
  });
}

export function notFound() {
  const body = `<section class="notfound"><div>
  <div class="notfound__code">404</div>
  <h1 class="mt-2" style="font-size:clamp(1.6rem,1.2rem + 1.5vw,2.4rem)">Сторінку не знайдено</h1>
  <p class="lead mt-2" style="margin-inline:auto">Можливо, її було переміщено. Спробуйте почати з головної або оберіть квартиру в каталозі.</p>
  <div class="flex wrap gap-1 mt-3" style="justify-content:center">${btn('На головну', '')}${btn('Обрати квартиру', 'flats/', { cls: 'btn--ghost' })}</div>
</div></section>`;
  return layout({ title: 'Сторінку не знайдено', description: 'Сторінку не знайдено.', path: '404.html', body, noindex: true });
}
