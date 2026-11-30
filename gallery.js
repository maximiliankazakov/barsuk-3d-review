const views = {
  overhead: ['Один док и верхняя каретка', 'overhead.html', 'Каретка обслуживает оба ряда. Посмотрите режимы «Вся партия», «Ожидание и обмен» и «Ход под балкой».', 'loader', 'Сцена с напольным загрузчиком'],
  cassette: ['Выдача прямо из кассеты', 'cassette.html', 'Первый макет. Курьеры забирают тары с фасада. Один задержанный заказ может занять всю кассету.', 'late', 'Если один заказ задержался'],
  fast: ['Один холодильник для быстрой выдачи', 'gallery.html?scene=fast', 'Нужны сигнал о прибытии курьера и свободная ячейка. Остальные заказы идут в основной холодный буфер.'],
  gallery: ['Все 14 анимаций', 'gallery.html', 'Выберите сценарий. Ход цикла можно перемотать и посмотреть крупным планом.'],
  loader: ['Сменный стеллаж и напольный загрузчик', 'gallery.html?scene=hybrid', 'Робот оставляет стеллаж с партией. Локальный загрузчик доставляет тару в ячейки по одной.', 'overhead', 'Версия с верхней кареткой'],
  late: ['Обмен кассет с задержанным заказом', 'gallery.html?scene=cassette-exchange', 'Последний заказ перемещают в адресную резервную ячейку. Пустую кассету вывозят, и док принимает новую.', 'cassette', 'Выдача из кассеты'],
  manual: ['2.2 · Ручная приёмка', 'gallery.html?scene=2.2', 'Сотрудник снимает тару у дока и ставит её в холодильник с фасада.'],
  lift: ['2.1 · Лифт с толкателем', 'gallery.html?scene=2.1', 'Платформа передаёт тару приёмнику, а лифт подаёт её на полку с тыла.'],
  layout: ['План пилота на одном холодильнике', 'pilot.html', 'Переключите 2.2 и 2.1, чтобы сравнить размещение оборудования.'],
  storage: ['План вместимости', 'storage.html', 'Выберите холодильник, чтобы увидеть маршрут. На схеме с шестью ячейками на ярус виден резерв в 24 ячейки.'],
  exchange: ['План обмена кассет', 'exchange.html', 'Посмотрите, где таблетка ждёт, пока вторая вывозит пустую кассету из дока.']
};

const frame = document.querySelector('#scene-frame');
const title = document.querySelector('#viewer-title');
const note = document.querySelector('#viewer-note');
const openScene = document.querySelector('#open-scene');
const relatedScene = document.querySelector('#related-scene');
const viewer = document.querySelector('#viewer');
const fullscreenButton = document.querySelector('[data-fullscreen]');
const outsideViewer = document.querySelectorAll('.skip, .site-header, .intro, .options, .lower');
const release = document.documentElement.dataset.release;
const links = document.querySelectorAll('[data-view]');
let active = 'overhead';
let expanded = false;
let requestingFullscreen = false;

function activate(key, reveal = false) {
  if (!Object.hasOwn(views, key)) return;
  const [label, path, description, relatedKey, relatedLabel] = views[key];
  const url = new URL('./scenes/' + path, location.href);
  url.searchParams.set('v', release);
  title.textContent = label;
  note.textContent = description;
  openScene.href = url.href;
  relatedScene.hidden = !relatedKey;
  if (relatedKey) {
    relatedScene.href = '#' + relatedKey;
    relatedScene.textContent = relatedLabel;
  }
  url.searchParams.set('embed', '1');
  frame.title = label;
  if (key !== active) frame.contentWindow.location.replace(url.href);
  active = key;
  links.forEach(link => {
    if (link.dataset.view === key) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  if (reveal) {
    title.focus({ preventScroll: true });
    viewer.scrollIntoView({ block: 'start' });
  }
}

function updateFullscreen() {
  const fullscreen = expanded || document.fullscreenElement === viewer;
  fullscreenButton.textContent = fullscreen ? 'Выйти из полного экрана' : 'На весь экран';
  const scene = frame.contentDocument;
  scene?.documentElement?.toggleAttribute('data-scene-fullscreen', fullscreen);
  scene?.addEventListener('keydown', exitExpandedOnEscape);
}

function setExpanded(value) {
  expanded = value;
  viewer.classList.toggle('viewer-expanded', value);
  document.body.classList.toggle('viewer-expanded-page', value);
  if (value) {
    viewer.setAttribute('role', 'dialog');
    viewer.setAttribute('aria-modal', 'true');
  } else {
    viewer.removeAttribute('role');
    viewer.removeAttribute('aria-modal');
  }
  outsideViewer.forEach(element => { element.inert = value; });
  updateFullscreen();
  fullscreenButton.focus({ preventScroll: true });
}

function exitExpandedOnEscape(event) {
  if (expanded && event.key === 'Escape' && !event.defaultPrevented) {
    event.preventDefault();
    setExpanded(false);
  }
}

fullscreenButton.addEventListener('click', async () => {
  if (requestingFullscreen) return;
  if (expanded) {
    setExpanded(false);
    return;
  }
  if (!document.fullscreenEnabled || !viewer.requestFullscreen) {
    setExpanded(true);
    return;
  }

  requestingFullscreen = true;
  try {
    if (document.fullscreenElement === viewer) await document.exitFullscreen();
    else await viewer.requestFullscreen();
  } catch {
    if (document.fullscreenElement !== viewer) setExpanded(true);
  } finally {
    requestingFullscreen = false;
    updateFullscreen();
  }
});

document.addEventListener('fullscreenchange', updateFullscreen);
document.addEventListener('keydown', exitExpandedOnEscape);
frame.addEventListener('load', updateFullscreen);

window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.source !== frame.contentWindow || event.data?.type !== 'barsuk-scene-height') return;
  const height = event.data.height;
  if (Number.isFinite(height) && height > 80 && height < 3000) {
    frame.style.height = Math.ceil(height) + 'px';
  }
});

window.addEventListener('hashchange', () => {
  const key = location.hash.slice(1);
  if (!key) activate('overhead');
  else activate(key, true);
});

links.forEach(link => link.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (location.hash === link.hash) activate(link.dataset.view, true);
}));

const initialView = location.hash.slice(1);
if (Object.hasOwn(views, initialView)) activate(initialView, true);
else activate('overhead');
