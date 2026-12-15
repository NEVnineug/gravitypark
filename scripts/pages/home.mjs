import { layout, pic, icon, motif, btn, leadBtn, linkArrow, eyebrow, url, money, num, esc, leadSection } from '../lib.mjs';
import { SITE, PROMOS, PROMO_NOTE, TYPE_COPY, INFRA, DISTANCES, HOUSES, KEY_FACTS, DEV_STATS, AWARDS, ENERGY_SOURCES, FAQ, GALLERY } from '../content.mjs';
import { typeStats, faqHtml, faqLd, housesHtml, progressCard, paymentCards, promoCards, quiz } from './shared.mjs';

export default function home({ flats, progress }) {
  const stats = typeStats(flats);
  const minPrice = Math.min(...flats.map((f) => f.price));
  const counts = { all: flats.length, 1: stats[1].count, 2: stats[2].count, 3: stats[3].count };

  const hero = `<section class="hero" aria-label="Gravity Park">
  <div class="hero__media">${pic(5970, { alt: 'Збудовані будинки ЖК Gravity Park серед дерев', sizes: '100vw', priority: true })}</div>
  <div class="container hero__body">
    <div class="hero__content">
      <p class="hero__kicker"><b>${icon('bolt')}</b>Перший енергонезалежний житловий комплекс</p>
      <h1>Оточений лісом <em>у місті</em></h1>
      <p class="hero__lead">Квартири комфорт-класу від «Креатор-Буд» у Святошинському районі Києва — серед дорослих дерев, з власною інфраструктурою та світлом без відключень.</p>
      <div class="hero__ctas">
        ${btn('Обрати квартиру', 'flats/', { cls: 'btn--green btn--lg' })}
        ${leadBtn('Записатися на зустріч', { cls: 'btn--ghost-light btn--lg', subject: 'Запис на зустріч (hero)', ic: 'calendar' })}
      </div>
    </div>
    <form class="quick" action="${url('flats/')}" method="get" data-quick data-counts='${JSON.stringify(counts)}'>
      <p class="quick__title">Швидкий підбір <small>${flats.length} квартир у продажу</small></p>
      <div class="quick__row">
        <span class="quick__label" id="q-rooms">Кількість кімнат</span>
        <div class="chips" role="group" aria-labelledby="q-rooms">
          ${[1, 2, 3].map((r) => `<label><input class="sr-only" type="checkbox" name="rooms" value="${r}"><span class="chip">${r}-кімн.</span></label>`).join('')}
        </div>
      </div>
      <div class="quick__row">
        <label class="quick__label" for="q-budget">Бюджет</label>
        <select class="field__input" id="q-budget" name="max">
          <option value="">Будь-який</option>
          <option value="3000000">до 3 млн грн</option>
          <option value="4000000">до 4 млн грн</option>
          <option value="5000000">до 5 млн грн</option>
          <option value="6000000">до 6 млн грн</option>
        </select>
      </div>
      <button class="btn btn--primary btn--block" type="submit"><span data-quick-label>Показати ${flats.length} квартир</span>${icon('arrow', 'icon--arrow')}</button>
    </form>
  </div>
  <div class="hero__facts">
    <div class="container">
      <ul class="hero__facts-list" role="list">
        <li class="hero__fact"><strong>від ${money(minPrice)} грн</strong><span>вартість квартири з урахуванням акції</span></li>
        <li class="hero__fact"><strong>2,30 грн/кВт⋅год</strong><span>тариф Free Watt — майже вдвічі дешевше</span></li>
        <li class="hero__fact"><strong>−11%</strong><span>знижка при 100% оплаті до 31.01.2027</span></li>
        <li class="hero__fact"><strong>4 будинки</strong><span>уже введено в експлуатацію</span></li>
      </ul>
    </div>
  </div>
</section>`;

  const promos = `<section class="section section--tight" aria-labelledby="promo-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div>${eyebrow('Діють до 31 січня 2027')}<h2 id="promo-title" class="mt-2">Найкращий момент для покупки</h2></div>
      <p class="lead">Акції діють у будинках черги deluxe, включно з уже збудованими. Менеджер розрахує вартість обраної квартири з урахуванням знижки.</p>
    </div>
    ${promoCards()}
    <p class="xs muted mt-3">${PROMO_NOTE}</p>
  </div>
</section>`;

  const types = `<section class="section section--paper" id="types" aria-labelledby="types-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div>${eyebrow('Планування')}<h2 id="types-title" class="mt-2">Квартири з терасами, балконами та видом на ліс</h2></div>
      <p class="lead">Просторі кухні-вітальні, балкони від 5 до 20 м², на перших поверхах — власні літні тераси. Ціни — актуальні, з урахуванням акції.</p>
    </div>
    <div class="types reveal" data-tabs>
      <div class="tabs" role="tablist" aria-label="Тип квартири">
        ${[1, 2, 3].map((r, i) => `<button class="tab" role="tab" id="tab-r${r}" aria-controls="panel-r${r}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${TYPE_COPY[r].name} <span class="muted">· ${stats[r].count}</span></button>`).join('')}
      </div>
      ${[1, 2, 3].map((r, i) => {
        const s = stats[r]; const c = TYPE_COPY[r];
        return `<div class="type-panel" role="tabpanel" id="panel-r${r}" aria-labelledby="tab-r${r}"${i ? ' hidden' : ''}>
        <div class="type-panel__plan">
          <span class="badge badge--promo">${icon('percent')} −11% при 100% оплаті</span>
          ${pic(s.example.img, { alt: `Приклад планування: ${c.name.toLowerCase()} квартира ${num(s.example.area)} м²`, sizes: '(min-width: 960px) 55vw, 100vw' })}
        </div>
        <div class="type-panel__info">
          <h3>${c.name} квартири</h3>
          <p>${c.text}</p>
          <dl class="spec-list">
            <div><dt>Площа</dt><dd>від ${num(s.minArea)} <small>м²</small></dd></div>
            <div><dt>Ціна за м²</dt><dd>від ${money(s.minM2)} <small>грн</small></dd></div>
            <div><dt>Вартість</dt><dd>від ${money(s.minPrice)} <small>грн</small></dd></div>
          </dl>
          <div class="type-panel__ctas">
            ${btn(`Дивитись ${s.count} варіант${s.count % 10 === 1 && s.count !== 11 ? '' : (s.count % 10 >= 2 && s.count % 10 <= 4 && (s.count < 10 || s.count > 20) ? 'и' : 'ів')}`, `flats/?rooms=${r}`, { cls: 'btn--primary' })}
            ${leadBtn('Отримати планування', { cls: 'btn--ghost', subject: `Планування: ${c.short}`, ic: 'download' })}
          </div>
        </div>
      </div>`;
      }).join('')}
    </div>
  </div>
</section>`;

  const reasons = [
    { t: 'Ліс навколо — і місто поруч', p: 'Будинки оточує Святошинський лісовий масив, поряд — малий Святошинський ліс, озеро «Верховина» та Святошинське озеро. До метро «Житомирська» — 2,2 км.', l: ['Про локацію', 'about/#location'] },
    { t: 'Світло без відключень і за кращою ціною', p: 'Сонячні панелі Jinko, інвертори та акумулятори DEYE дають автономність під час відключень і тариф Free Watt — 2,30 грн/кВт⋅год.', l: ['Як це працює', 'energy/'] },
    { t: 'Усе необхідне — на території', p: 'Власний ТРЦ із супермаркетом, ресторан, SPA-зона з басейном, школа з дитячим садком, спортивні майданчики й тенісні корти.', l: ['Інфраструктура', 'about/#infrastructure'] },
    { t: 'Надійний забудовник з 2006 року', p: '«Креатор-Буд» — вертикально інтегрований холдинг повного циклу: 55+ проєктів і понад 600 тис. м² введеного житла. Частина будинків Gravity Park уже збудована.', l: ['Про забудовника', 'developer/'] }
  ];
  const why = `<section class="section" aria-labelledby="why-title">
  <div class="container">
    <div class="reasons">
      <div class="reasons__media reveal">
        ${pic(5975, { alt: 'Двір ЖК Gravity Park з дорослими деревами', sizes: '(min-width: 1000px) 50vw, 100vw' })}
        <span class="badge badge--dark">${icon('tree')} Святошинський район, Київ</span>
      </div>
      <div>
        <div class="reveal">${eyebrow('Чому Gravity Park')}<h2 id="why-title" class="mt-2">Тиша природи, комфорт міста і впевненість у завтрашньому дні</h2>
        <p class="lead mt-2">Проєкт розроблений архітектурною компанією Archimatika та поєднує житлове середовище з природою навколо — з екологічних матеріалів і за сучасними технологіями.</p></div>
        <div class="mt-4">
          ${reasons.map((r, i) => `<article class="reason reveal">
            <span class="reason__num">0${i + 1}</span>
            <div><h3>${r.t}</h3><p>${r.p}</p>${linkArrow(r.l[0], r.l[1])}</div>
          </article>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>`;

  const energy = `<section class="section section--dark energy" aria-labelledby="energy-title">
  <div class="container">
    <div class="energy__grid">
      <div class="reveal">
        ${eyebrow('Енергонезалежність')}
        <h2 id="energy-title" class="mt-2">Світло є завжди. І коштує майже вдвічі менше</h2>
        <p class="lead mt-2">У разі відключень комплекс працює автономно: у квартирах є світло, працюють ліфти, системи безпеки та освітлення. А за світло в під’їздах, ліфтах і паркінгу мешканці не платять зовсім.</p>
        <ul class="sources" role="list">
          ${ENERGY_SOURCES.map((s) => `<li class="source"><span class="source__icon">${icon(s.icon)}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></li>`).join('')}
        </ul>
        <div class="mt-4">${btn('Детальніше про Free Watt', 'energy/', { cls: 'btn--green' })}</div>
      </div>
      <div class="tariff reveal" style="--d:.1s">
        <span class="tariff__sun"></span>
        <p class="tariff__label">Тариф Free Watt для мешканців</p>
        <div class="tariff__value"><strong>2,30</strong><span>грн / кВт⋅год</span></div>
        <p class="tariff__note">Однакова ціна вдень і вночі. Підключення автоматичне — без заяв і додаткових дій, з моменту заселення.</p>
        <div class="tariff__chips"><span>Сонячні панелі Jinko</span><span>Акумулятори DEYE</span><span>IBUILD 2026 — «Енергонезалежний ЖК»</span></div>
      </div>
    </div>
  </div>
</section>`;

  const infra = `<section class="section" id="infrastructure" aria-labelledby="infra-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div>${eyebrow('Інфраструктура')}<h2 id="infra-title" class="mt-2">Місто в комплексі, ліс — за порогом</h2></div>
      <p class="lead">На території розташуються власний ТРЦ із супермаркетом, ресторан, SPA-зона з басейном, школа з дитячим садочком та багато іншого.</p>
    </div>
    <div class="infra reveal">
      ${INFRA.map((it) => `<div class="infra__item"><span class="infra__icon">${icon(it.icon)}</span><span class="infra__kicker">${it.kicker}</span><h3>${it.title}</h3><p>${it.text}</p></div>`).join('')}
    </div>
  </div>
</section>`;

  const quizSec = `<section class="section section--paper section--tight" aria-labelledby="quiz-title">
  <div class="container">${quiz()}</div>
</section>`;

  const location = `<section class="section" id="location" aria-labelledby="loc-title">
  <div class="container">
    <div class="location">
      <div class="reveal">
        ${eyebrow('Розташування')}
        <h2 id="loc-title" class="mt-2">Святошинський ліс з одного боку, метро — з іншого</h2>
        <p class="lead mt-2">Gravity Park розташований серед зелені Святошинського району: нові будинки оточує лісовий масив, поряд — малий Святошинський ліс, озеро «Верховина» та Святошинське озеро.</p>
        <ul class="distances" role="list">
          ${DISTANCES.map((d) => `<li class="distance"><span class="distance__name">${icon(d.icon)}${d.name}</span><span class="distance__val">${d.value}<small>${d.unit}</small></span></li>`).join('')}
        </ul>
        <a class="link-arrow" href="${SITE.mapLink}" target="_blank" rel="noopener"><span>Прокласти маршрут у Google Maps</span>${icon('arrow-up-right')}</a>
      </div>
      <div class="map-card reveal" style="--d:.1s" data-map="${esc(SITE.mapEmbed)}">
        <div class="map-card__placeholder">
          ${pic(5978, { alt: 'Візуалізація ЖК Gravity Park серед лісу', sizes: '(min-width:1000px) 55vw, 100vw', cls: 'map-card__img' })}
        </div>
        <div class="map-card__label"><div><strong>${SITE.address}</strong><span>Відділ продажів працює щодня</span></div><button class="btn btn--sm btn--ghost" type="button" data-map-load>${icon('pin')}<span>Показати мапу</span></button></div>
      </div>
    </div>
  </div>
</section>`;

  const galleryIds = [5380, 5381, 5382, 5383, 5384, 5386, 5387, 5390, 5955];
  const gallery = `<section class="section section--paper" aria-labelledby="gal-title">
  <div class="container">
    <div class="flex between items-center wrap gap-2 reveal" style="margin-bottom:2.5rem">
      <div>${eyebrow('Галерея')}<h2 id="gal-title" class="mt-2">Подивіться, як тут живеться</h2></div>
      <div class="flex gap-1 items-center"><div class="strip-nav"><button class="round-btn" type="button" data-strip-prev aria-label="Гортати назад">${icon('arrow-left')}</button><button class="round-btn" type="button" data-strip-next aria-label="Гортати вперед">${icon('arrow')}</button></div></div>
    </div>
    <div class="strip reveal" data-strip data-gallery>
      ${galleryIds.map((id, i) => `<a class="strip__item" href="${'#'}" data-lb="${id}" aria-label="Відкрити фото ${i + 1}">${pic(id, { alt: 'Благоустрій та двори ЖК Gravity Park', sizes: '(min-width: 640px) 38vw, 82vw' })}</a>`).join('')}
    </div>
    <div class="mt-3">${linkArrow('Уся галерея', 'gallery/')}</div>
  </div>
</section>`;

  const build = `<section class="section" aria-labelledby="build-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div>${eyebrow('Будуємо відкрито')}<h2 id="build-title" class="mt-2">4 будинки вже введено в експлуатацію</h2></div>
      <div><p class="lead">Щомісяця публікуємо фотозвіт з будівельного майданчика. Наживо будівництво можна побачити, завітавши до відділу продажу.</p></div>
    </div>
    <div class="reveal">${housesHtml()}</div>
    <div class="progress-grid progress-grid--3 mt-4">
      ${progress.slice(0, 3).map((p, i) => `<div class="reveal" style="--d:${i * 0.08}s">${progressCard(p)}</div>`).join('')}
    </div>
    <div class="mt-3 flex wrap gap-2 between items-center">${linkArrow('Усі звіти з будівництва', 'construction/')}${linkArrow('Документи та дозволи', 'documents/')}</div>
  </div>
</section>`;

  const dev = `<section class="section section--paper" aria-labelledby="dev-title">
  <div class="container">
    <div class="split-media">
      <div class="reveal">
        ${eyebrow('Забудовник')}
        <h2 id="dev-title" class="mt-2">«Креатор-Буд» — створюємо досконале житло з 2006 року</h2>
        <p class="lead mt-2">Вертикально інтегрований холдинг повного циклу, який завжди виконує зобов’язання. Будуємо у Тернополі, Львові та Києві.</p>
        <div class="stats stats--2 mt-4">${DEV_STATS.map((s) => `<div class="stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}</div>
        <div class="mt-3">${linkArrow('Детальніше про забудовника', 'developer/')}</div>
      </div>
      <div class="reveal" style="--d:.1s">
        <div class="award" style="background:#fff">
          <span class="award__icon">${icon('award')}</span>
          <div><strong>Три нагороди премії IBUILD 2026</strong><span>Ukrainian Special Building Awards — головна будівельна премія України</span></div>
        </div>
        <ul class="checklist mt-3" role="list">
          ${AWARDS.map((a) => `<li>${icon('star')}<span><b class="accent-green" style="color:var(--ink)">${a.title}</b> — ${a.who}</span></li>`).join('')}
        </ul>
        <div class="media-frame media-frame--wide mt-3">${pic(5977, { alt: 'Будинки Gravity Park', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
      </div>
    </div>
  </div>
</section>`;

  const pay = `<section class="section" aria-labelledby="pay-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div>${eyebrow('Умови придбання')}<h2 id="pay-title" class="mt-2">Оберіть зручний спосіб оплати</h2></div>
      <p class="lead">Як розтермінування, так і 100% оплата мають свої переваги. Менеджер допоможе порахувати обидва варіанти для обраної квартири.</p>
    </div>
    ${paymentCards()}
  </div>
</section>`;

  const faq = `<section class="section section--paper" aria-labelledby="faq-title">
  <div class="container">${faqHtml(FAQ, 'faq-title')}</div>
</section>`;

  const body = hero + promos + types + why + energy + infra + quizSec + location + gallery + build + dev + pay + faq + leadSection();

  return layout({
    title: 'ЖК Gravity Park від «Креатор-Буд» — квартири в Києві, оточені лісом',
    description: `Перший енергонезалежний ЖК комфорт-класу на Берестейському проспекті, 139. Квартири від ${money(minPrice)} грн, знижка 11%, розтермінування на 3 роки, тариф Free Watt 2,30 грн/кВт⋅год.`,
    path: '',
    body,
    overlayHeader: true,
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'ApartmentComplex', name: 'ЖК Gravity Park',
      description: 'Перший енергонезалежний житловий комплекс комфорт-класу від «Креатор-Буд», оточений лісом у Святошинському районі Києва.',
      url: SITE.domain, telephone: '+380442948044', image: SITE.domain + '/assets/img/u5970-1280.webp',
      address: { '@type': 'PostalAddress', streetAddress: 'проспект Берестейський, 139', addressLocality: 'Київ', addressCountry: 'UA' },
      numberOfAvailableAccommodationUnits: flats.length
    }, faqLd(FAQ)]
  });
}
