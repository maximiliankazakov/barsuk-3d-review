(() => {
  const root = document.documentElement;
  const parameters = new URLSearchParams(location.search);
  const embedded = parameters.get('embed') === '1';
  const scene = root.dataset.scenePage === 'gallery' ? parameters.get('scene') : null;
  const storageKey = `barsuk-scene:${location.pathname}:${scene ?? ''}`;
  const dark = matchMedia('(prefers-color-scheme: dark)');

  if (embedded) root.dataset.sceneEmbed = '';
  const applyTheme = () => { root.dataset.theme = dark.matches ? 'dark' : 'light'; };
  applyTheme();
  dark.addEventListener('change', applyTheme);

  let state = null;
  try {
    state = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null');
  } catch {
    // Browsers may disable local storage for embedded or file documents.
  }
  if (scene) state = { privateContent: { id: scene, time: 0, zoomed: false } };

  window.openai = {
    get widgetState() { return state; },
    async setWidgetState(next) {
      state = next;
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(state));
      } catch {
        // Interaction continues without persisting state.
      }
    },
  };

  if (window.parent === window || location.origin === 'null') return;

  document.addEventListener('DOMContentLoaded', () => {
    const section = document.querySelector('body > section');
    if (!section) return;
    let lastHeight;
    const publishHeight = () => {
      const { bottom } = section.getBoundingClientRect();
      const bottomPadding = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
      const height = Math.ceil(bottom + window.scrollY + bottomPadding);
      if (!height || height === lastHeight) return;
      lastHeight = height;
      window.parent.postMessage({ type: 'barsuk-scene-height', height }, location.origin);
    };
    new ResizeObserver(publishHeight).observe(section);
    publishHeight();
  }, { once: true });
})();
