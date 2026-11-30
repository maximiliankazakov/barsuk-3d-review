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
  if (scene) state = { privateContent: { id: scene, time: 0 } };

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

  if (!embedded || window.parent === window || location.origin === 'null') return;
  try {
    if (window.parent.location.origin !== location.origin) return;
  } catch {
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const section = document.querySelector('body > section');
    if (!section) return;
    root.dataset.sceneFit = '';
    let lastHeight;
    let pendingFrame;
    const publishHeight = () => {
      pendingFrame = undefined;
      if (root.hasAttribute('data-scene-fullscreen')) return;
      const { top, height: sectionHeight } = section.getBoundingClientRect();
      const bottomPadding = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
      const contentHeight = Math.max(sectionHeight, section.scrollHeight);
      const height = Math.ceil(top + contentHeight + window.scrollY + bottomPadding);
      if (!height || height === lastHeight) return;
      lastHeight = height;
      window.parent.postMessage({ type: 'barsuk-scene-height', url: location.href, height }, location.origin);
    };
    const scheduleHeight = () => {
      if (pendingFrame === undefined) pendingFrame = requestAnimationFrame(publishHeight);
    };
    const observer = new ResizeObserver(scheduleHeight);
    observer.observe(section);
    for (const child of section.children) observer.observe(child);
    new MutationObserver(() => {
      lastHeight = undefined;
      scheduleHeight();
    }).observe(root, { attributeFilter: ['data-scene-fullscreen'] });
    scheduleHeight();
  }, { once: true });
})();
