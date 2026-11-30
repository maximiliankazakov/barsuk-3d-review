const views = {
  overhead: ['Один док и верхняя каретка', 'overhead.html', 'Выберите этап, чтобы увидеть забор тары, путь каретки и укладку в ячейку крупным планом.', 'loader', 'Сцена с напольным загрузчиком'],
  cassette: ['Выдача прямо из кассеты', 'cassette.html', 'Первый макет. Курьеры забирают тары с фасада. Один задержанный заказ может занять всю кассету.', 'late', 'Если один заказ задержался'],
  fast: ['Один холодильник для быстрой выдачи', 'gallery.html?scene=fast', 'Нужны сигнал о прибытии курьера и свободная ячейка. Остальные заказы идут в основной холодный буфер.'],
  gallery: ['Все 14 анимаций', 'gallery.html', 'Выберите сценарий и нажмите на нужный этап. «Весь цикл» запускает анимацию целиком.'],
  loader: ['Сменный стеллаж и напольный загрузчик', 'gallery.html?scene=hybrid', 'Таблетка оставляет стеллаж. Каретка на неподвижной раме переносит тару в ячейку.', 'overhead', 'Версия с верхней кареткой'],
  late: ['Обмен кассет с задержанным заказом', 'gallery.html?scene=cassette-exchange', 'Последний заказ перемещают в адресную резервную ячейку. Пустую кассету вывозят, и док принимает новую.', 'cassette', 'Выдача из кассеты'],
  manual: ['2.2 · Ручная приёмка', 'gallery.html?scene=2.2', 'Сотрудник снимает тару у дока и ставит её в холодильник с фасада.'],
  lift: ['2.1 · Лифт с толкателем', 'gallery.html?scene=2.1', 'Платформа передаёт тару приёмнику, а лифт подаёт её на полку с тыла.'],
  storage: ['План вместимости', 'storage.html', 'Выберите холодильник, чтобы увидеть маршрут. На схеме с шестью ячейками на ярус виден резерв в 24 ячейки.'],
  exchange: ['План обмена кассет', 'exchange.html', 'Посмотрите, где таблетка ждёт, пока вторая вывозит пустую кассету из дока.']
};

const frame = document.querySelector('#scene-frame');
const title = document.querySelector('#viewer-title');
const note = document.querySelector('#viewer-note');
const openScene = document.querySelector('#open-scene');
const relatedScene = document.querySelector('#related-scene');
const viewer = document.querySelector('#viewer');
const viewerHeader = viewer.querySelector('.viewer-header');
const main = viewer.closest('main');
const fullscreenButton = document.querySelector('[data-fullscreen]');
const outsideViewer = document.querySelectorAll('.skip, .site-header, .intro, .options');
const release = document.documentElement.dataset.release;
const links = document.querySelectorAll('[data-view]');
let active = 'overhead';
let sceneURL = frame.src;
let expanded = false;
let requestingFullscreen = false;

function fullscreenActive() {
  return expanded || document.fullscreenElement === viewer;
}

function updateCanvasSpace() {
  const root = frame.contentDocument?.documentElement;
  if (!root || fullscreenActive()) return;
  const top = frame.getBoundingClientRect().top + window.scrollY;
  const bottomInset = parseFloat(getComputedStyle(main).paddingBottom) +
    parseFloat(getComputedStyle(frame).marginBottom) + parseFloat(getComputedStyle(viewer).borderBottomWidth);
  const available = Math.max(0, Math.floor(window.innerHeight - top - bottomInset));
  root.style.setProperty('--scene-inline-space', available + 'px');
  const fitViewport = window.innerWidth >= 900 && available >= 450;
  root.toggleAttribute('data-scene-size-to-viewport', fitViewport);
  root.toggleAttribute('data-scene-compact', fitViewport && available < 540);
}

function activate(key, { reveal = false, focus = false } = {}) {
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
  sceneURL = url.href;
  frame.title = label;
  if (key !== active) frame.contentWindow.location.replace(url.href);
  active = key;
  links.forEach(link => {
    if (link.dataset.view === key) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  if (focus) title.focus({ preventScroll: true });
  if (reveal) viewer.scrollIntoView({ block: 'start' });
}

function updateFullscreen() {
  const fullscreen = fullscreenActive();
  fullscreenButton.textContent = fullscreen ? 'Выйти' : 'На весь экран';
  fullscreenButton.setAttribute('aria-label', fullscreen ? 'Выйти из полного экрана' : 'На весь экран');
  const scene = frame.contentDocument;
  scene?.documentElement?.toggleAttribute('data-scene-fullscreen', fullscreen);
  scene?.addEventListener('keydown', exitExpandedOnEscape);
  updateCanvasSpace();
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
window.addEventListener('resize', updateCanvasSpace);
new ResizeObserver(updateCanvasSpace).observe(viewerHeader);

window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.source !== frame.contentWindow || event.data?.type !== 'barsuk-scene-height' ||
    event.data.url !== sceneURL || fullscreenActive()) return;
  const height = event.data.height;
  if (Number.isFinite(height) && height > 80 && height < 3000) {
    frame.style.height = Math.ceil(height) + 'px';
  }
});

window.addEventListener('hashchange', () => {
  const key = location.hash.slice(1);
  if (!key) activate('overhead');
  else activate(key, { reveal: true, focus: true });
});

links.forEach(link => link.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (location.hash === link.hash) activate(link.dataset.view, { reveal: true, focus: event.detail === 0 });
}));

const initialView = location.hash.slice(1);
if (Object.hasOwn(views, initialView)) activate(initialView, { reveal: true });
else activate('overhead');
