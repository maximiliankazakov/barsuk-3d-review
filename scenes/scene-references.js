(() => {
  const rackDelivery = {
    name: 'Reeman Fly Boat · Китай',
    note: 'На заводе робот подвозит съёмную раму к месту передачи, опускает её и уезжает. В кейсе перевозят производственные грузы.',
    links: [['Кейс и видео Reeman', 'https://reeman.cn/knowledge/fly-boat-elevator-delivery/']],
  };
  const liftingBase = {
    name: 'PUDU T300 Lifting · Китай',
    note: 'Серийная база перевозит отдельную раму целиком. На видео сотрудник снимает один жёсткий короб с тележки, пока робот стоит под ней. Пищевая кассета и стыковка со шкафом требуют адаптации.',
    links: [
      ['Модель T300 Lifting', 'https://www.pudurobotics.com/en/products/pudut300'],
      ['Ручное снятие тары · 1:12', 'https://www.youtube.com/watch?v=hHCNiwrKGhk&t=72s'],
    ],
  };
  const jordao = {
    name: 'Jordão Click & Collect · Португалия',
    note: 'У шкафа есть сквозное исполнение с охлаждением −1…+5 °C и поштучной выдачей. Сотрудник загружает каждую ячейку вручную. Автоматическая вставка кассеты для «Барсука» остаётся отдельным узлом.',
    links: [
      ['Шкаф производителя', 'https://jordao.com/pt/catalogo/click-and-collect-cacifos-alimentares-innovcool-supermercado-peixaria'],
      ['Видео шкафа', 'https://vimeo.com/810965779'],
    ],
  };
  const meituan = {
    name: 'Meituan · двусторонний шкаф · Китай',
    note: 'Кухня кладёт заказ с одной стороны, курьер забирает его через свою дверцу с другой. Китайский шкаф рассчитан на тёплые заказы и поштучную ручную загрузку.',
    links: [['Двусторонняя модель', 'https://123.meituan.com/serve/biz-detail/business/168/158']],
  };
  const hikrobotExchange = {
    name: 'Hikrobot · обмен полных и пустых стоек · Китай',
    note: 'В документации описана смена стоек через промежуточную позицию. В варианте с двумя роботами один увозит пустую стойку и освобождает место для полной. Сценарий начинается с уже освобождённой стойки.',
    links: [['Схема обмена Hikrobot', 'https://wiki-lmr.rms.hikrobotics.com/AMR/LMR/Technical-Support/Implementation-Plan/Business-scenario/Empty-full-exchange']],
  };
  const spider = {
    name: 'BlueSword Spider Sky-Shuttle Four-Way · Китай',
    note: 'Подвесная платформа принимает тару, а верхняя тележка переходит между рядами. У серийной версии минимум 1 м рабочего прохода. Компактный тыльный канал, внешняя кассета и раскладка в шесть холодильников относятся к эскизу «Барсука».',
    links: [
      ['Оборудование Four-Way', 'https://www.bluesword.com/solutions/products/spider-material-handling-automation'],
      ['Передача тары · 0:25', 'https://www.youtube.com/watch?v=gA0XqW-g57s&t=25s'],
      ['Переход между рядами · 0:32', 'https://www.youtube.com/watch?v=gA0XqW-g57s&t=32s'],
      ['Рельсы и смена ряда · 0:50', 'https://www.youtube.com/watch?v=ZwAkQh-Pt9Y&t=50s'],
    ],
  };
  const references = {
    '1.1': [
      {
        name: 'Hikrobot TP5-50DC · Китай',
        note: 'Мобильная мачта поднимает тару на выбранный ярус, телескопическая вилка работает с полкой. Серийная машина рассчитана на складской стеллаж. Стыковка с тылом двустороннего холодильника требует адаптации.',
        links: [
          ['Серия Hikrobot CTU', 'https://www.hikrobotics.com/en/mobilerobot/CTU/'],
          ['Видео работы с полками', 'https://www.youtube.com/watch?v=4e4uPC9oKeo'],
        ],
      },
      { ...jordao, note: 'Сквозной холодильный шкаф: загрузка и выдача с разных сторон, диапазон −1…+5 °C. Связь с мобильной мачтой и автоматическое открытие тыльного доступа требуют интеграции.' },
    ],
    '1.2': [
      {
        name: 'Hai Robotics × Zuellig Pharma · китайское оборудование',
        note: 'На объекте в Южной Корее два мобильных мачтовых HaiPick A42T обслуживают адресные полки в охлаждаемой зоне. Это складское внедрение с выделенными холодными роботами. Переезд через дверь между зонами относится к нашему эскизу.',
        links: [
          ['Кейс с холодной зоной', 'https://www.hairobotics.com/cases/zuellig-pharma'],
          ['Модель A42T и демонстрация', 'https://www.hairobotics.com/robots/haipick-a42t'],
        ],
      },
    ],
    'cold-accumulator': [
      {
        name: 'Fulfil Solutions · патентная заявка · США',
        note: 'На рисунках 70–73 роботы с готовыми заказами заезжают в охлаждаемую секцию, ждут и подают заказ к окну, где человек забирает его с платформы. Выдержка в холоде на самом роботе описана в патентной заявке.',
        links: [
          ['Роботы в холодной секции · рис. 70–73', 'https://patents.google.com/patent/US20250296717A1/en'],
          ['Технология Fulfil и видео', 'https://www.fulfil.com/technology'],
        ],
      },
    ],
    '2.1': [
      {
        name: 'LiBiao AirRob + FloorBot · Китай',
        note: 'Напольный робот передаёт отдельный короб подъёмному роботу, тот ставит его по адресу на стеллаже. У AirRob подъёмный робот движется по стойкам. В сцене подъёмник стационарный, а тара уходит через тыл холодильника.',
        links: [
          ['Кейс Skechers в Китае', 'https://www.libiaorobot.com/en/news/detail?id=168&type=2'],
          ['Видео передачи', 'https://www.youtube.com/watch?v=LxeOrDPsDLw'],
        ],
      },
      {
        name: 'ForwardX и DELIECN · Китай',
        note: 'Роликовый AMR передаёт короб на буфер, стационарный коробочный лифт перемещает его между уровнями. Это два серийных узла. Стык, толкатель и проход в холодильник проектируются под конкретную тару.',
        links: [
          ['ForwardX Conveyor AMR', 'https://www.lingdongkeji.com/conveyor-amr/'],
          ['Лифт DELIECN', 'https://www.deliecn.com/conveying-equipment/tote-lifter/'],
        ],
      },
    ],
    '2.2': [
      {
        name: 'ForwardX · приёмка сотрудником в магазине · Китай',
        note: 'Робот привозит собранную партию к месту сортировки, где с ней работает сотрудник, и возвращает пустой стеллаж. Ручная укладка в холодильник с фасада относится к нашей схеме.',
        links: [['Кейс магазина', 'https://www.forwardx.com/case/membership-store-o2o-picking-in-store/']],
      },
      {
        name: 'Reeman ABOT40B · Китай',
        note: 'Это серийная база, на которой в нашей сцене робот подвозит тару к точке ручной разгрузки. Держатель тары и стол приёмки добавляются отдельно.',
        links: [['Характеристики платформы', 'https://reeman.cn/products/dual-laser-fly-boat-chassis/']],
      },
    ],
    '3': [
      {
        name: 'Guanhou · подвесной транспортёр · Китай',
        note: 'Подвесная тележка перевозит жёсткие оборотные короба, поднимает и опускает их. Подача и приём идут через ролики. Поставщик описывает серийную систему для складов. Подача в холодильник требует отдельного стыка.',
        links: [['Модель с подъёмом тары', 'https://www.guanhou.com/kzssxt/sjskfkzcxt/']],
      },
      {
        name: 'Freshippo / Hema · Китай',
        note: 'Собранные заказы едут из торгового зала в зону доставки по подвесному конвейеру. На объекте используют пакеты со штрихкодами. В сцене по верхней трассе едет жёсткая тара.',
        links: [
          ['Линия поставщика TUKU', 'https://tuku-singapore.com/solutions/newretail-freshippo-conveyor/'],
          ['Видео линии Hema', 'https://www.youtube.com/watch?v=sP6t1vApnsM'],
        ],
      },
      {
        name: 'Richards-Wilcox × Dematic · США',
        note: 'Жёсткие короба автоматически загружаются на верхнюю линию и по идентификатору выгружаются на ролики на нужной станции. В описанном внедрении линия заканчивается складским приёмником.',
        links: [['Кейс с жёсткой тарой', 'https://rwconveyor.com/resources/case-studies/case-study-dematic-corporation/']],
      },
    ],
    'hybrid': [
      {
        name: 'Geekplus PopPick Lite · Китай',
        note: 'Робот подвозит целый стеллаж, стационарная станция извлекает из него отдельную тару. Кейс подтверждает поштучное извлечение. Оставление стеллажа на опорах и перенос в холодный шкаф показаны в нашей схеме.',
        links: [
          ['Кейс MiTAC и видео', 'https://www.geekplus.com/case-studies/mitac_ppl'],
          ['Демонстрация работы с тарой', 'https://www.youtube.com/watch?v=fyoTOjFlbqk'],
        ],
      },
      rackDelivery,
      {
        name: 'Qingdao ANT · патент на полезную модель · Китай',
        note: 'Робот привозит съёмный стеллаж к точке стыковки. Отдельный рельсовый штабелёр берёт из него тару вилкой и переносит в адресную ячейку. Источник — чертежи и описание конструкции.',
        links: [['Патент и схемы', 'https://patents.google.com/patent/CN220906093U/zh']],
      },
    ],
    cassette: [
      jordao,
      meituan,
      {
        name: 'Myrmex Grocery Pickup · Греция',
        note: 'Производитель описывает пополнение целыми стеллажами с 20 тарами и последующую выдачу отдельных заказов. Заказ подаётся через общую автоматизированную точку выдачи. В нашей схеме курьер берёт тару из самой кассеты.',
        links: [['Описание загрузки стеллажа', 'https://www.myrmex-inc.com/solutions/grocery-pickup']],
      },
    ],
    'cassette-exchange': [
      {
        name: 'Myrmex Grocery Pickup · Греция',
        note: 'Перед пополнением система перекладывает отдельные тары, чтобы освободить сменный стеллаж у входа. По описанию производителя это часть работы буфера. Резервная ячейка именно для опоздавшего курьера относится к нашему сценарию.',
        links: [['Описание системы', 'https://www.myrmex-inc.com/solutions/grocery-pickup']],
      },
      hikrobotExchange,
    ],
    fast: [
      {
        name: 'Shoalter / HKTV in:Five · Гонконг',
        note: 'Отчёт подтверждает пилот холодной выдачи в Манчестере. Подача заказа в свободную ячейку ближе к приезду и возврат при опоздании описаны в патентной заявке. Британский проект прекращён.',
        links: [
          ['Алгоритм подачи по времени', 'https://patents.google.com/patent/EP4129863A1/en#:~:text=If%20the%20customer%20is%20late'],
          ['Отчёт о пилоте · стр. 15', 'https://www1.hkexnews.hk/listedco/listconews/sehk/2024/0327/2024032700492.pdf#page=15'],
          ['Статус проекта · 2026', 'https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0826/2026082600490.pdf#page=4'],
        ],
      },
      {
        name: 'Myrmex Grocery Pickup · Греция',
        note: 'Производитель описывает ускоренную самовыдачу по сигналу геозоны. Отдельный быстрый холодильник и правило распределения заказов между ним и буфером остаются частью нашей схемы.',
        links: [
          ['Выдача с геозоной', 'https://www.myrmex-inc.com/solutions/grocery-pickup'],
          ['Анимация производителя', 'https://www.youtube.com/watch?v=IDOoKSLlprs'],
        ],
      },
    ],
    'hybrid-manual': [rackDelivery, liftingBase],
    overhead: [spider],
    'mixed-temperature': [
      {
        name: 'Retail Robotics × DéliPop / Carrefour · Франция',
        note: 'После сканирования кода робот подаёт охлаждённую часть заказа в окно. Замороженную часть забирают из отдельного модуля. В кейсе подтверждена раздельная выдача одного заказа.',
        links: [
          ['Кейс DéliPop', 'https://www.rrobotics.co/case-study/delipop-tomorrows-innovations-for-todays-users/'],
          ['Схема двух температур · ARCTAN', 'https://insertnord.com/wp-content/uploads/2020/06/Retail-Robotics_Arctan-DS.pdf'],
        ],
      },
      {
        name: 'Cleveron в Coop Estonia · Эстония',
        note: 'Роботизированный шкаф хранит продукты в охлаждении и заморозке и подаёт их к окну выдачи по коду. Оператор описывает выдачу. Маршрут двух тар от одного дока относится к нашему эскизу.',
        links: [['Кейс оператора Coop', 'https://www.coop.ee/telli-toidukaup-uude-robotkappi']],
      },
    ],
    'mobile-fridge': [
      {
        name: 'Reeman Hussar Pro · Китай',
        note: 'На базе HBOT20P заказчик собрал автономный закрытый модуль с функцией охлаждения и выдачей на точке доставки. Видео показывает движение модуля. Стыковка с окном и поштучный толкатель относятся к нашей схеме.',
        links: [
          ['Кейс охлаждаемого мобильного модуля', 'https://reeman.cn/cases/hussar-pro-enclosed-food-delivery-robot-case/'],
          ['Видео движения модуля', 'https://www.youtube.com/shorts/fy_Hvo3m2VE'],
        ],
      },
    ],
  };

  const page = document.documentElement.dataset.scenePage;
  const section = document.querySelector('body > section');
  const chooser = section?.querySelector('[data-scene]');
  const toolbar = section?.querySelector('.concepts-buttons') ?? section?.querySelector('.viz-controls');
  const storageRoute = section?.querySelector('.storage-route');
  if (!toolbar && !storageRoute) return;

  const panel = document.createElement('aside');
  panel.className = 'scene-reference-panel';
  panel.id = 'scene-references';
  panel.setAttribute('popover', 'auto');
  panel.setAttribute('aria-labelledby', 'scene-references-title');
  panel.innerHTML = `
    <header class="scene-reference-header">
      <h2 id="scene-references-title">Аналоги этой сцены</h2>
      <button type="button" class="btn" popovertarget="scene-references" popovertargetaction="hide" autofocus>Закрыть</button>
    </header>
    <div class="scene-reference-list"></div>`;
  document.body.append(panel);

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'btn scene-reference-toggle';
  trigger.textContent = 'Аналоги';
  trigger.setAttribute('popovertarget', panel.id);
  if (toolbar) toolbar.append(trigger);
  else storageRoute.after(trigger);

  const list = panel.querySelector('.scene-reference-list');
  const key = page === 'storage' ? 'overhead' : page === 'exchange' ? 'cassette-exchange' : page;
  function render() {
    const items = references[chooser?.value || key] ?? [];
    trigger.hidden = !items.length;
    list.replaceChildren(...items.map(({ name, note, links }) => {
      const article = document.createElement('article');
      const heading = document.createElement('h3');
      heading.textContent = name;
      const copy = document.createElement('p');
      copy.textContent = note;
      const actions = document.createElement('p');
      actions.className = 'scene-reference-links';
      for (const [text, url] of links) {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = text;
        actions.append(link);
      }
      article.append(heading, copy, actions);
      return article;
    }));
  }

  chooser?.addEventListener('change', render);
  panel.addEventListener('beforetoggle', event => {
    if (event.newState === 'open') render();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.matches(':popover-open')) event.stopImmediatePropagation();
  }, { capture: true });
  render();
})();
