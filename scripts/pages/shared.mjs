import { pic, icon, btn, leadBtn, linkArrow, eyebrow, url, money, num, esc, motif } from '../lib.mjs';
import { HOUSES, PROMOS, TYPE_COPY } from '../content.mjs';

export function typeStats(flats) {
  const out = {};
  for (const r of [1, 2, 3]) {
    const list = flats.filter((f) => f.rooms === r);
    const minArea = Math.min(...list.map((f) => f.area));
    const ex = list.filter((f) => f.area === minArea).sort((a, b) => a.price - b.price)[0];
    out[r] = {
      count: list.length,
      minArea,
      minPrice: Math.min(...list.map((f) => f.price)),
      minM2: Math.min(...list.map((f) => f.m2price)),
      example: ex
    };
  }
  return out;
}

export function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
}

const fill = (html) => html
  .replace('{terms}', url('terms/')).replace('{plan}', url('general-plan/')).replace('{tech}', url('technology/'));

export function faqHtml(items, titleId = 'faq-title', title = 'Відповіді на часті запитання') {
  return `<div class="faq">
  <div class="faq__aside reveal">
    ${eyebrow('FAQ')}
    <h2 id="${titleId}" class="mt-2">${title}</h2>
    <p class="lead mt-2">Не знайшли відповіді? Менеджер відділу продажів проконсультує телефоном або під час зустрічі.</p>
    <div class="mt-3 flex wrap gap-1">${leadBtn('Поставити запитання', { cls: 'btn--primary', subject: 'Запитання (FAQ)' })}</div>
  </div>
  <div class="accordion reveal">
    ${items.map((it, i) => `<details class="acc"${i === 0 ? ' open' : ''}><summary>${it.q}<span class="acc__plus" aria-hidden="true"></span></summary><div class="acc__body">${fill(it.a)}</div></details>`).join('')}
  </div>
</div>`;
}

export function faqLd(items) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a.replace(/<[^>]+>/g, '') } }))
  };
}

export function housesHtml() {
  return `<div class="legend" style="margin-bottom:1rem"><span><i style="background:var(--green)"></i>Введено в експлуатацію</span><span><i style="background:var(--blue)"></i>Будується — плановий термін здачі</span></div>
<ul class="houses" role="list">
  ${HOUSES.map((h) => `<li class="house${h.done ? ' house--done' : ''}">
    <span class="house__name">Будинок</span>
    <span class="house__num">${h.n}</span>
    ${h.done ? `<span class="badge badge--done">${icon('check')} Введено</span>` : `<span class="badge badge--progress">${icon('calendar')} ${h.end}</span>`}
    <span class="house__dates">Старт: <b>${h.start}</b></span>
  </li>`).join('')}
</ul>`;
}

export function progressCard(p, { large = false } = {}) {
  return `<a class="pcard${large ? ' pcard--lg' : ''}" href="${url(`construction/${p.slug}/`)}">
  ${pic(p.photos[0], { alt: `Хід будівництва Gravity Park — ${p.title}`, sizes: '(min-width:1100px) 33vw, (min-width:700px) 50vw, 100vw' })}
  <span class="badge badge--dark pcard__count">${icon('image')} ${p.photos.length} фото</span>
  <span class="pcard__body"><span><span class="pcard__date">${p.date}</span><span class="pcard__title" style="display:block">${p.title}</span></span><span class="pcard__go">${icon('arrow-up-right')}</span></span>
</a>`;
}

export function promoCards() {
  const [a, b, c] = PROMOS;
  return `<div class="promos">
  <a class="promo promo--feature reveal" href="${url('news/' + a.slug + '/')}">
    ${motif('promo__shape', 'light')}
    <span class="promo__value">${a.value}<small>${a.unit}</small></span>
    <span class="promo__title">${a.title}</span>
    <span class="promo__text">${a.text}</span>
    <span class="promo__more link-arrow">Умови акції ${icon('arrow')}</span>
  </a>
  ${[b, c].map((p, i) => `<a class="promo reveal" style="--d:${(i + 1) * 0.08}s" href="${url('news/' + p.slug + '/')}">
    <span class="promo__value">${p.value}<small>${p.unit}</small></span>
    <span class="promo__title">${p.title}</span>
    <span class="promo__text">${p.text}</span>
    <span class="promo__more link-arrow">Умови акції ${icon('arrow')}</span>
  </a>`).join('')}
</div>`;
}

export function paymentCards() {
  return `<div class="pay">
  <article class="pay__card reveal">
    <div class="pay__top"><div><h3>Покупка при 100% оплаті</h3><p class="muted mt-1">Максимальна вигода за чинними акціями</p></div><span class="badge badge--promo">−11%</span></div>
    <div><div class="pay__big">−11%</div><p class="pay__big-note">знижка на житло до 31.01.2027</p></div>
    <ul class="checklist" role="list">
      <li>${icon('check')}<span>Можна скористатися чинними акціями та спеціальними пропозиціями</span></li>
      <li>${icon('check')}<span>Термін платежу — 4 банківські дні з дати укладення договору</span></li>
      <li>${icon('check')}<span>Вартість залишається незмінною, крім випадків зміни площі за паспортом БТІ</span></li>
    </ul>
    ${leadBtn('Розрахувати вартість зі знижкою', { cls: 'btn--primary', subject: 'Розрахунок: 100% оплата' })}
  </article>
  <article class="pay__card pay__card--accent reveal" style="--d:.08s">
    <div class="pay__top"><div><h3>Купівля в розтермінування</h3><p class="mt-1" style="color:#9fb0d4">Перший внесок і рівні щомісячні платежі</p></div><span class="badge badge--promo">Акція</span></div>
    <div><div class="pay__big">30%</div><p class="pay__big-note">мінімальний перший внесок</p></div>
    <ul class="checklist" role="list">
      <li>${icon('check')}<span>Залишок вартості сплачується щомісячно рівними частинами</span></li>
      <li>${icon('check')}<span>Акційне розтермінування на три роки — до 31.01.2027</span></li>
      <li>${icon('check')}<span>Діє в будинках черги deluxe, включно з уже збудованими</span></li>
    </ul>
    ${leadBtn('Отримати графік платежів', { cls: 'btn--green', subject: 'Розрахунок: розтермінування' })}
  </article>
</div>`;
}

export function quiz() {
  return `<div class="quiz reveal" data-quiz>
  <div class="quiz__aside">
    ${eyebrow('Персональний підбір', 'eyebrow--light')}
    <h2 id="quiz-title">Підберемо квартиру під ваш бюджет за 3 кроки</h2>
    <p>Дайте відповідь на три запитання — менеджер надішле добірку відповідних квартир з актуальними цінами та умовами акцій.</p>
    <div class="quiz__progress"><span class="small" data-quiz-step-label>Крок 1 з 4</span><div class="quiz__bar"><i data-quiz-bar></i></div></div>
  </div>
  <div class="quiz__main">
    <form data-quiz-form novalidate>
      <fieldset class="quiz__step is-active" data-step="1" style="border:0;padding:0;margin:0">
        <legend class="quiz__q">Скільки кімнат вам потрібно?</legend>
        <div class="options options--2">
          ${[['1 кімната', 'від 28,9 м²'], ['2 кімнати', 'від 55,8 м²'], ['3 кімнати', 'від 77,3 м²'], ['Ще не визначився', 'допоможемо обрати']].map(([l, s], i) => `<label class="option"><input type="radio" name="rooms" value="${l}"${i === 0 ? ' required' : ''}><span><span>${l}<small>${s}</small></span></span></label>`).join('')}
        </div>
      </fieldset>
      <fieldset class="quiz__step" data-step="2" style="border:0;padding:0;margin:0">
        <legend class="quiz__q">На який бюджет орієнтуєтесь?</legend>
        <div class="options options--2">
          ${['До 3 млн грн', '3–4 млн грн', '4–5,5 млн грн', 'Понад 5,5 млн грн'].map((l, i) => `<label class="option"><input type="radio" name="budget" value="${l}"${i === 0 ? ' required' : ''}><span>${l}</span></label>`).join('')}
        </div>
      </fieldset>
      <fieldset class="quiz__step" data-step="3" style="border:0;padding:0;margin:0">
        <legend class="quiz__q">Який спосіб оплати розглядаєте?</legend>
        <div class="options">
          ${[['100% оплата', 'знижка 11% за акцією'], ['Розтермінування', 'перший внесок від 30%, до 3 років'], ['Ще не вирішив', 'порівняємо обидва варіанти']].map(([l, s], i) => `<label class="option"><input type="radio" name="payment" value="${l}"${i === 0 ? ' required' : ''}><span><span>${l}<small>${s}</small></span></span></label>`).join('')}
        </div>
      </fieldset>
      <div class="quiz__step" data-step="4">
        <p class="quiz__q">Куди надіслати добірку?</p>
        <div class="form">
          <div class="form__row form__row--2">
            <div class="field" data-field="name"><label class="field__label" for="quiz-name">Ім’я</label><input class="field__input" id="quiz-name" name="name" type="text" autocomplete="name" placeholder="Як до вас звертатися" minlength="2" maxlength="60"><span class="field__error" role="alert">Вкажіть ім’я</span></div>
            <div class="field" data-field="phone"><label class="field__label" for="quiz-phone">Телефон</label><input class="field__input" id="quiz-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 __ ___ __ __" data-phone><span class="field__error" role="alert">Вкажіть номер у форматі +380 XX XXX XX XX</span></div>
          </div>
          <div class="form__status" role="status" aria-live="polite"></div>
          <p class="form__note">Натискаючи кнопку, ви погоджуєтеся на обробку персональних даних для зворотного зв’язку.</p>
        </div>
      </div>
      <div class="quiz__nav">
        <button type="button" class="quiz__back" data-quiz-back hidden>${icon('arrow-left')} Назад</button>
        <button type="button" class="btn btn--primary" data-quiz-next><span>Далі</span>${icon('arrow', 'icon--arrow')}</button>
      </div>
    </form>
    <div class="form-success" tabindex="-1">
      <div class="form-success__icon">${icon('check')}</div>
      <h3>Дякуємо! Добірку вже готуємо</h3>
      <p>Менеджер зв’яжеться з вами у робочий час, щоб уточнити деталі та надіслати варіанти.</p>
      <div class="mt-3">${btn('Переглянути квартири самостійно', 'flats/', { cls: 'btn--ghost' })}</div>
    </div>
  </div>
</div>`;
}

export function flatTitle(f) { return `${f.rooms}-кімнатна квартира, ${num(f.area)} м²`; }

export function flatCard(f) {
  const save = f.oldPrice ? f.oldPrice - f.price : 0;
  return `<article class="fcard">
  <div class="fcard__plan">
    <div class="fcard__badges">${f.promo ? '<span class="badge badge--promo">−11%</span>' : '<span></span>'}<span class="badge">Буд. ${f.house}</span></div>
    ${pic(f.img, { alt: `Планування: ${flatTitle(f)}`, sizes: '(min-width:1100px) 300px, (min-width:640px) 45vw, 90vw' })}
  </div>
  <div class="fcard__body">
    <h3 class="fcard__title"><a href="${url(`flats/${f.id}/`)}">${flatTitle(f)}</a></h3>
    <div class="fcard__meta"><span>Поверх <b>${f.floor}</b></span><span>Тип <b>${f.plan}</b></span>${f.living ? `<span>Житлова <b>${num(f.living)} м²</b></span>` : ''}</div>
    <div class="fcard__price">
      <strong>${money(f.price)} грн</strong>${save > 0 ? `<s>${money(f.oldPrice)}</s>` : ''}
      <small>${money(f.m2price)} грн/м²${save > 0 ? ` · економія ${money(save)} грн` : ''}</small>
    </div>
  </div>
</article>`;
}
