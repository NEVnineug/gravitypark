import { layout, pic, icon, btn, leadBtn, linkArrow, eyebrow, url, money, num, esc, pageHero, leadSection, imgLarge, imgSrc } from '../lib.mjs';
import { SITE, PROMO_NOTE } from '../content.mjs';
import { flatCard, flatTitle, paymentCards, plural } from './shared.mjs';

const houseSort = (a, b) => a.localeCompare(b, 'uk', { numeric: true });

function filtersPanel(flats) {
  const houses = [...new Set(flats.map((f) => f.house))].sort(houseSort);
  const floors = [...new Set(flats.map((f) => f.floor))].sort((a, b) => a - b);
  const minA = Math.floor(Math.min(...flats.map((f) => f.area)));
  const maxA = Math.ceil(Math.max(...flats.map((f) => f.area)));
  const minP = Math.min(...flats.map((f) => f.price));
  const maxP = Math.max(...flats.map((f) => f.price));
  return `<aside class="filters" id="filters" data-filters aria-label="Фільтри">
  <div class="filters__head"><h2>Фільтри</h2><div class="flex items-center gap-1"><button class="filters__reset" type="button" data-reset>Скинути</button><button class="modal__close filters__close" type="button" style="position:static" aria-label="Закрити фільтри" data-filters-close>${icon('x')}</button></div></div>
  <div class="fgroup"><span class="fgroup__label" id="fl-rooms">Кількість кімнат</span>
    <div class="chips" role="group" aria-labelledby="fl-rooms">${[1, 2, 3].map((r) => `<label><input class="sr-only" type="checkbox" name="rooms" value="${r}"><span class="chip">${r}</span></label>`).join('')}</div></div>
  <div class="fgroup"><span class="fgroup__label" id="fl-house">Будинок</span>
    <div class="chips" role="group" aria-labelledby="fl-house">${houses.map((h) => `<label><input class="sr-only" type="checkbox" name="house" value="${h}"><span class="chip">${h}</span></label>`).join('')}</div></div>
  <div class="fgroup"><span class="fgroup__label" id="fl-floor">Поверх</span>
    <div class="chips" role="group" aria-labelledby="fl-floor">${floors.map((h) => `<label><input class="sr-only" type="checkbox" name="floor" value="${h}"><span class="chip">${h}</span></label>`).join('')}</div></div>
  <div class="fgroup"><span class="fgroup__label">Площа, м²</span>
    <div class="range"><input type="number" name="amin" inputmode="decimal" placeholder="від ${minA}" aria-label="Площа від" min="${minA}" max="${maxA}"><span>—</span><input type="number" name="amax" inputmode="decimal" placeholder="до ${maxA}" aria-label="Площа до" min="${minA}" max="${maxA}"></div></div>
  <div class="fgroup"><span class="fgroup__label">Вартість, грн</span>
    <div class="range"><input type="number" name="min" inputmode="numeric" placeholder="від ${(minP / 1e6).toFixed(1)} млн" aria-label="Вартість від" step="100000"><span>—</span><input type="number" name="max" inputmode="numeric" placeholder="до ${(maxP / 1e6).toFixed(1)} млн" aria-label="Вартість до" step="100000"></div></div>
  <label class="flex items-center gap-1 small" style="cursor:pointer"><input type="checkbox" name="promo" value="1" style="width:20px;height:20px;accent-color:var(--blue)"> Лише з акційною ціною</label>
  <button class="btn btn--primary btn--block filters__apply hide-desktop" type="button" data-filters-close><span data-apply-label>Показати</span></button>
</aside>`;
}

export function flatsPage({ flats }) {
  const sorted = [...flats].sort((a, b) => a.price - b.price);
  const cards = sorted.map((f) => `<div class="flat-item" data-id="${f.id}" data-rooms="${f.rooms}" data-house="${esc(f.house)}" data-floor="${f.floor}" data-area="${f.area}" data-price="${f.price}" data-promo="${f.promo ? 1 : 0}">${flatCard(f)}</div>`).join('\n');
  const body = `${pageHero({
    title: 'Квартири в ЖК Gravity Park',
    lead: `${flats.length} ${plural(flats.length, 'квартира', 'квартири', 'квартир')} у продажу в будинках черги deluxe — з актуальними цінами та знижкою 11% при повній оплаті. Скористайтеся фільтрами, щоб підібрати варіант під ваші вимоги.`,
    crumbs: [{ label: 'Квартири' }],
    eyebrowText: 'Житлова нерухомість'
  })}
<section class="section section--tight" style="padding-top:2.5rem">
  <div class="container">
    <div class="catalog" data-catalog>
      ${filtersPanel(flats)}
      <div class="results">
        <div class="results__bar">
          <p class="results__count" aria-live="polite"><span data-count>${flats.length}</span> <span data-count-word>${plural(flats.length, 'квартира', 'квартири', 'квартир')}</span></p>
          <div class="results__tools">
            <button class="btn btn--ghost btn--sm filters__toggle" type="button" data-filters-open aria-controls="filters">${icon('sliders')}<span>Фільтри</span></button>
            <label class="sr-only" for="sort">Сортування</label>
            <select id="sort" data-sort>
              <option value="price-asc">Спочатку дешевші</option>
              <option value="price-desc">Спочатку дорожчі</option>
              <option value="area-asc">Менша площа</option>
              <option value="area-desc">Більша площа</option>
            </select>
          </div>
        </div>
        <div class="flat-grid" data-grid>
${cards}
        </div>
        <div class="empty" data-empty hidden>
          <h3>За цими параметрами квартир немає</h3>
          <p>Змініть фільтри або залиште заявку — менеджер підбере схожі варіанти.</p>
          <div class="flex wrap gap-1" style="justify-content:center"><button class="btn btn--ghost" type="button" data-reset>Скинути фільтри</button>${leadBtn('Підібрати з менеджером', { subject: 'Підбір квартири (порожній фільтр)' })}</div>
        </div>
        <div class="load-more"><button class="btn btn--ghost" type="button" data-more hidden><span>Показати ще</span></button></div>
        <div class="inline-cta mt-4">
          <div><h3>Не знайшли ідеальний варіант?</h3><p>Менеджер підбере квартиру під ваш запит та розрахує вартість з урахуванням акцій.</p></div>
          <div class="inline-cta__actions">${leadBtn('Підібрати з менеджером', { cls: 'btn--green', subject: 'Підбір квартири (каталог)' })}<a class="btn btn--ghost-light" href="${SITE.phoneHref}">${icon('phone')}<span>Зателефонувати</span></a></div>
        </div>
        <p class="xs muted mt-3">${PROMO_NOTE}</p>
      </div>
    </div>
  </div>
</section>
<div class="backdrop" data-backdrop></div>
${leadSection({ title: 'Подивіться квартиру наживо', text: 'Запишіться на зустріч у відділі продажів: покажемо планування, будинки та будівельний майданчик, підберемо спосіб оплати.' })}`;
  return layout({
    title: 'Квартири в ЖК Gravity Park — ціни та планування',
    description: `Підбір квартир у ЖК Gravity Park: 1-, 2- та 3-кімнатні від ${money(Math.min(...flats.map((f) => f.price)))} грн. Фільтри за кімнатами, будинком, поверхом, площею та ціною. Знижка 11% при 100% оплаті.`,
    path: 'flats/', current: 'flats/', body, scripts: ['catalog.js']
  });
}

export function flatDetail(f, { flats }) {
  const title = flatTitle(f);
  const save = f.oldPrice ? f.oldPrice - f.price : 0;
  const similar = flats.filter((x) => x.id !== f.id && x.rooms === f.rooms)
    .sort((a, b) => Math.abs(a.area - f.area) - Math.abs(b.area - f.area)).slice(0, 4);
  const ctx = { title, sub: `Буд. ${f.house} · ${f.floor} поверх · ${money(f.price)} грн`, img: imgSrc(f.img, 600) };
  const views = [
    f.img && { id: f.img, label: 'Креслення' },
    f.imgFurniture && { id: f.imgFurniture, label: 'З меблями' },
    f.imgFloor && { id: f.imgFloor, label: 'План поверху' }
  ].filter(Boolean);

  const body = `<section class="page-hero" style="padding-bottom:2rem">
  <div class="container"><div class="page-hero__inner">
    ${'' /* breadcrumbs */}
    <nav class="breadcrumbs" aria-label="Навігаційний ланцюжок"><ol><li><a href="${url('')}">Головна</a></li><li><a href="${url('flats/')}">Квартири</a></li><li aria-current="page">№${f.id}</li></ol></nav>
  </div></div>
</section>
<section class="section section--paper" style="padding-top:0">
  <div class="container">
    <div class="flat-detail">
      <div class="plan-viewer" data-plan-viewer>
        <div class="plan-viewer__stage" data-plan-stage title="Натисніть, щоб збільшити">
          ${views.map((v, i) => pic(v.id, { alt: `${v.label}: ${title}`, sizes: '(min-width:1100px) 60vw, 100vw', lazy: i > 0, priority: i === 0, attrs: `data-view="${i}" data-full="${imgLarge(v.id)}"${i ? ' hidden' : ''}` })).join('')}
        </div>
        <div class="plan-viewer__bar">
          <div class="tabs" role="tablist" aria-label="Вигляд планування">
            ${views.map((v, i) => `<button class="tab" type="button" role="tab" aria-selected="${i === 0}" data-view-btn="${i}">${v.label}</button>`).join('')}
          </div>
          <div class="flex gap-1 wrap">
            <button class="btn btn--ghost btn--sm" type="button" data-plan-zoom>${icon('zoom')}<span>Збільшити</span></button>
            ${f.pdf ? `<a class="btn btn--ghost btn--sm" href="${esc(f.pdf)}" target="_blank" rel="noopener">${icon('download')}<span>PDF</span></a>` : ''}
          </div>
        </div>
      </div>
      <aside class="flat-side">
        <div class="flat-card">
          <div class="flex wrap gap-1">${f.promo ? '<span class="badge badge--promo">−11% при 100% оплаті</span>' : ''}<span class="badge">Черга ${f.queue || 'deluxe'}</span></div>
          <h1>${title}</h1>
          <dl class="kv">
            <div><dt>Будинок</dt><dd>${f.house}</dd></div>
            <div><dt>Поверх</dt><dd>${f.floor}</dd></div>
            <div><dt>Загальна площа</dt><dd>${num(f.area)} м²</dd></div>
            <div><dt>Житлова площа</dt><dd>${f.living ? num(f.living) + ' м²' : '—'}</dd></div>
            <div><dt>Тип планування</dt><dd>${f.plan}</dd></div>
            <div><dt>Секція</dt><dd>${f.section}</dd></div>
          </dl>
          <div class="price-box">
            ${save > 0 ? `<span class="price-box__old">Звичайна вартість <s>${money(f.oldPrice)} грн</s></span>` : ''}
            <span class="price-box__new">${money(f.price)} грн</span>
            <span class="price-box__m2">${money(f.m2price)} грн за м²${save > 0 ? ' · акційна вартість' : ''}</span>
            ${save > 0 ? `<span class="badge badge--done price-box__save">${icon('wallet')} Економія ${money(save)} грн</span>` : ''}
          </div>
          ${leadBtn('Забронювати перегляд', { cls: 'btn--primary btn--lg btn--block', subject: `Перегляд квартири №${f.id}`, context: ctx, ic: 'calendar' })}
          ${leadBtn('Розрахувати розтермінування', { cls: 'btn--ghost btn--block', subject: `Розтермінування: квартира №${f.id}`, context: ctx, ic: 'wallet' })}
          <a class="btn btn--ghost btn--block" href="${SITE.phoneHref}">${icon('phone')}<span>${SITE.phone}</span></a>
        </div>
        <p class="xs muted">${f.promo ? 'Ціна вказана з урахуванням акції «11% знижки при 100% оплаті», що діє до 31.01.2027. ' : ''}Остаточну вартість і наявність уточнюйте у відділі продажу.</p>
      </aside>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head section-head--split reveal"><div>${eyebrow('Умови')}<h2 class="mt-2">Як можна придбати цю квартиру</h2></div><p class="lead">100% оплата зі знижкою або розтермінування з першим внеском від 30%.</p></div>
    ${paymentCards()}
  </div>
</section>
${similar.length ? `<section class="section section--paper">
  <div class="container">
    <div class="flex between items-center wrap gap-2" style="margin-bottom:2rem"><div>${eyebrow('Схожі квартири')}<h2 class="mt-2">Варто також подивитися</h2></div>${linkArrow('Усі квартири', `flats/?rooms=${f.rooms}`)}</div>
    <div class="flat-grid">${similar.map(flatCard).join('')}</div>
  </div>
</section>` : ''}
${leadSection({ title: 'Запишіться на перегляд', subject: `Перегляд квартири №${f.id}`, text: `${title} у будинку ${f.house}. Покажемо планування, будинок і територію, розрахуємо вартість та графік платежів.` })}`;

  return layout({
    title: `${title}, буд. ${f.house}, ${f.floor} поверх — ${money(f.price)} грн`,
    description: `${title} у ЖК Gravity Park: будинок ${f.house}, ${f.floor} поверх, тип ${f.plan}. Акційна ціна ${money(f.price)} грн (${money(f.m2price)} грн/м²). Розтермінування від 30%.`,
    path: `flats/${f.id}/`, current: 'flats/', body, ogImage: f.img,
    jsonld: {
      '@context': 'https://schema.org', '@type': 'Apartment', name: title,
      floorSize: { '@type': 'QuantitativeValue', value: f.area, unitCode: 'MTK' }, numberOfRooms: f.rooms, floorLevel: String(f.floor),
      address: { '@type': 'PostalAddress', streetAddress: 'проспект Берестейський, 139', addressLocality: 'Київ', addressCountry: 'UA' },
      offers: { '@type': 'Offer', price: f.price, priceCurrency: 'UAH', availability: 'https://schema.org/InStock' }
    }
  });
}

export function parkingPage({ parkings }) {
  const types = [...new Set(parkings.map((p) => p.type))];
  const sorted = [...parkings].sort((a, b) => a.price - b.price);
  const minP = sorted[0].price;
  const typeIcon = (t) => t.includes('зарядкою') ? 'ev' : 'car';
  const cards = sorted.map((p) => {
    const ctx = { title: `Паркомісце №${p.num}`, sub: `${p.type} · ${money(p.price)} грн`, img: imgSrc(p.img, 600) };
    return `<div class="flat-item" data-type="${esc(p.type)}" data-floor="${p.floor}" data-price="${p.price}" data-area="${p.area}" data-rooms="0" data-house="" data-promo="${p.promo ? 1 : 0}">
  <article class="fcard">
    <div class="fcard__plan" data-lb-single="${imgLarge(p.img)}" style="cursor:zoom-in">
      <div class="fcard__badges">${p.promo ? '<span class="badge badge--promo">Акція</span>' : '<span></span>'}<span class="badge">${p.floor < 0 ? 'Рівень −1' : 'Покрівля'}</span></div>
      ${pic(p.img, { alt: `План паркінгу, паркомісце №${p.num}`, sizes: '(min-width:1100px) 300px, 90vw' })}
    </div>
    <div class="fcard__body">
      <h3 class="fcard__title">Паркомісце №${p.num}</h3>
      <div class="fcard__meta"><span class="flex items-center gap-1">${icon(typeIcon(p.type))} ${p.type}</span><span>Площа <b>${num(p.area)} м²</b></span></div>
      <div class="fcard__price"><strong>${money(p.price)} грн</strong><small>${money(p.m2price)} грн/м²</small></div>
      ${leadBtn('Забронювати', { cls: 'btn--ghost btn--block fcard__cta', subject: `Паркомісце №${p.num}`, context: ctx })}
    </div>
  </article>
</div>`;
  }).join('\n');

  const body = `${pageHero({
    title: 'Паркінг',
    lead: `Власне паркомісце — це зручно: не потрібно шукати місце для автівки, а в негоду вона захищена від снігу та дощу. ${parkings.length} місць у продажу від ${money(minP)} грн.`,
    crumbs: [{ label: 'Паркінг' }], eyebrowText: 'Знижка 15% при 100% оплаті',
    actions: btn('Умови акції', 'news/15-znizki-na-parkomiscya-v-zk-gravity-park-vid-kreator-bud/', { cls: 'btn--ghost' })
  })}
<section class="section section--tight" style="padding-top:2.5rem">
  <div class="container">
    <div class="band reveal" style="margin-bottom:2.5rem">
      ${types.map((t) => `<div><strong style="font-size:1.6rem">${parkings.filter((p) => p.type === t).length}</strong><span>${t}</span></div>`).join('')}
      <div><strong style="font-size:1.6rem">−15%</strong><span>знижка при повній оплаті до 31.01.2027</span></div>
    </div>
    <div class="catalog" data-catalog data-kind="parking">
      <aside class="filters" id="filters" data-filters aria-label="Фільтри">
        <div class="filters__head"><h2>Фільтри</h2><div class="flex items-center gap-1"><button class="filters__reset" type="button" data-reset>Скинути</button><button class="modal__close filters__close" type="button" style="position:static" aria-label="Закрити фільтри" data-filters-close>${icon('x')}</button></div></div>
        <div class="fgroup"><span class="fgroup__label" id="pk-type">Тип паркомісця</span>
          <div class="chips" role="group" aria-labelledby="pk-type" style="display:grid">${types.map((t) => `<label><input class="sr-only" type="checkbox" name="type" value="${esc(t)}"><span class="chip" style="justify-content:flex-start;width:100%">${t}</span></label>`).join('')}</div></div>
        <div class="fgroup"><span class="fgroup__label" id="pk-floor">Рівень</span>
          <div class="chips" role="group" aria-labelledby="pk-floor"><label><input class="sr-only" type="checkbox" name="floor" value="-1"><span class="chip">Підземний (−1)</span></label><label><input class="sr-only" type="checkbox" name="floor" value="1"><span class="chip">Покрівля</span></label></div></div>
        <div class="fgroup"><span class="fgroup__label">Вартість, грн</span>
          <div class="range"><input type="number" name="min" inputmode="numeric" placeholder="від" aria-label="Вартість від" step="50000"><span>—</span><input type="number" name="max" inputmode="numeric" placeholder="до" aria-label="Вартість до" step="50000"></div></div>
        <button class="btn btn--primary btn--block filters__apply hide-desktop" type="button" data-filters-close><span data-apply-label>Показати</span></button>
      </aside>
      <div class="results">
        <div class="results__bar">
          <p class="results__count" aria-live="polite"><span data-count>${parkings.length}</span> <span data-count-word>${plural(parkings.length, 'місце', 'місця', 'місць')}</span></p>
          <div class="results__tools">
            <button class="btn btn--ghost btn--sm filters__toggle" type="button" data-filters-open aria-controls="filters">${icon('sliders')}<span>Фільтри</span></button>
            <label class="sr-only" for="sort">Сортування</label>
            <select id="sort" data-sort><option value="price-asc">Спочатку дешевші</option><option value="price-desc">Спочатку дорожчі</option></select>
          </div>
        </div>
        <div class="flat-grid" data-grid>
${cards}
        </div>
        <div class="empty" data-empty hidden><h3>За цими параметрами місць немає</h3><p>Змініть фільтри або залиште заявку.</p><button class="btn btn--ghost" type="button" data-reset>Скинути фільтри</button></div>
        <div class="load-more"><button class="btn btn--ghost" type="button" data-more hidden><span>Показати ще</span></button></div>
      </div>
    </div>
  </div>
</section>
<div class="backdrop" data-backdrop></div>
${leadSection({ title: 'Забронюйте паркомісце', subject: 'Паркінг', text: 'Менеджер розповість про наявні місця, розрахує вартість зі знижкою 15% та покаже паркінг наживо.' })}`;
  return layout({
    title: 'Паркінг у ЖК Gravity Park — підземні місця та на покрівлі',
    description: `Паркомісця в ЖК Gravity Park від ${money(minP)} грн: підземні (зокрема з зарядкою для електромобілів) та на експлуатованій покрівлі. Знижка 15% при повній оплаті.`,
    path: 'parking/', current: 'parking/', body, scripts: ['catalog.js']
  });
}
