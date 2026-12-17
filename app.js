function rankSuffix(n) {
  if (!n) return '';
  if (n === 1) return 'st';
  if (n === 2) return 'nd';
  if (n === 3) return 'rd';
  return 'th';
}

function pickPrimaryFile(model) {
  const files = model.files || [];
  const preferred = model.default_quant || model.primary_quant;
  return (
    files.find((f) => f.quant === preferred)
    || files.find((f) => f.quant === 'Q8_0')
    || files.find((f) => String(f.quant || '').includes('Q8'))
    || files[0]
    || null
  );
}

function deriveUseCases(model) {
  const caps = model.capabilities || {};
  const uses = [];
  if (caps.streaming) uses.push('Live / streaming');
  if (model.speed_score >= 95) uses.push('Fastest / low latency');
  if (model.accuracy_score >= 88) uses.push('Highest accuracy');
  if (caps.translate) uses.push('Speech translation');
  if ((model.language_count || 0) >= 20) uses.push('Multilingual coverage');
  if ((model.languages || []).length === 1 && model.languages[0] === 'ru') uses.push('Russian speech');
  if ((model.languages || []).length === 1 && model.languages[0] === 'en') uses.push('English transcription');
  if (!uses.length) uses.push('General ASR');
  return [...new Set(uses)].slice(0, 3);
}

const I18N = {
  en: {
    langLabel: 'EN',
    eyebrow: 'ASR models · benchmark-style arena prototype',
    clustersLabel: 'Clusters',
    heroTitle: 'Compare ASR models the way people compare frontier LLMs.',
    heroText: '<b>Transcribe Arena</b> is a benchmark-style interface for speech recognition models: wide cluster-specific rankings, separate tradeoff maps, and dedicated detail pages for every model. This version is catalog-driven today, but already structured for future live transcription trials, orchestration, and commercial product flows.',
    metrics: { overall: 'Overall', accuracy: 'Accuracy', speed: 'Speed', languages: 'Languages' },
    langSelect: 'All languages',
    familySelect: 'All families',
    catalogTitle: 'Full model catalog',
    catalogSub: 'Every model visible from the Handy catalog, with click-through to a dedicated model page.',
    sourcesTitle: 'Where the site data comes from',
    sourcesSub: 'Transcribe Arena is built on top of Handy’s curated catalog layer, plus upstream model repositories and documentation surfaces.',
    sourceHandyTitle: 'Handy GitHub repo',
    sourceHandyMeta: 'Primary production source. We use the Handy catalog and its curation logic rather than raw model search.',
    sourceHandyNote: 'Includes catalog generation, editorial descriptions, recommended picks, and release-level updates.',
    sourceHfTitle: 'Hugging Face · handy-computer',
    sourceHfMeta: 'The real storage/download layer for model artifacts: GGUF files, quant variants, model cards, and repo-level metadata.',
    sourceHfNote: 'Useful for upstream links, downloads, likes, quant inventories, and artifact checks.',
    sourceDocsTitle: 'transcribe.cpp model docs',
    sourceDocsMeta: 'Technical documentation layer for model families, architectures, and future methodology/family pages on this site.',
    sourceDocsNote: 'Best source for richer family descriptions beyond the lightweight catalog card text.',
    methodologyTitle: 'Methodology',
    methodologyIntro: 'This site is a catalog arena, not a live benchmark. The scores come from Handy’s curated model catalog.',
    methodologyScores: 'Handy assigns each model two editorial scores:',
    accuracyLabel: 'Accuracy score',
    speedLabel: 'Speed score',
    scoreRange: 'Both range from 0 to 100. Higher is better.',
    scoreSource: 'These numbers reflect Handy’s own curation and editorial judgement, not an independent WER/CER sweep across standard datasets.',
    scoreUsage: 'Use them as a directional filter when comparing families, not as a final procurement metric.',
    methodologyFuture: 'A future version will add live transcription runs, side-by-side samples, and measured latency numbers.',
    methodologyUpdated: 'Catalog synced from',
    faqTitle: 'FAQ',
    faqSub: 'Questions the final public site should answer for users choosing transcription models.',
    ctaTitle: 'Want to evaluate your model?',
    ctaSub: 'This arena structure is ready for future live transcription tests, side-by-side model trials, and paid transcription flows.',
    exploreCatalog: 'Explore catalog',
    openCatalog: 'Open model catalog',
    openModelPage: 'Open model page →',
    downloadHF: 'Download on Hugging Face →',
    share: 'Share',
    copied: 'Copied!',
    footerLeaderboards: 'Leaderboards',
    footerCatalog: 'Catalog',
    footerSources: 'Sources',
    footerFAQ: 'FAQ',
    metricLabel: 'metric',
    selectedModel: 'Selected model',
    subsections: 'Subsections',
    sidebarNote: 'Each cluster has its own wide ranking and its own scatter plot. The goal is to avoid one overloaded mega-chart and instead make each capability family readable on its own.',
    landscapeSub: 'Wide scatter chart for this cluster only — accuracy on Y, speed on X, point size by language coverage.',
    leaderboardSub: 'Wide cluster-specific ranking. Each model opens a dedicated profile page.',
    topAccuracy: 'Top accuracy picks',
    fastest: 'Fastest picks',
    langCoverage: 'Language coverage picks',
    tableModel: 'Model',
    tableFamily: 'Family',
    tableLanguages: 'Languages',
    tableCapabilities: 'Capabilities',
    tableAccuracy: 'Accuracy',
    tableSpeed: 'Speed',
    tableUse: 'Primary use',
    baseModel: 'Base model',
    license: 'License',
    suggestedFit: 'Suggested fit',
    overall: 'Overall',
    noModels: 'No models in this cluster filter',
    noDesc: 'No description available.',
    generalUse: 'General use',
    generalASR: 'General ASR',
  },
  ru: {
    langLabel: 'RU',
    eyebrow: 'ASR-модели · прототип benchmark-арены',
    clustersLabel: 'Кластеры',
    heroTitle: 'Сравнивай ASR-модели так же, как сравнивают передовые LLM.',
    heroText: '<b>Transcribe Arena</b> — это интерфейс для сравнения моделей распознавания речи: кластерные рейтинги, карты компромиссов и отдельные страницы для каждой модели. Сейчас это каталог, но структура уже готова под живые транскрипции, оркестрацию и коммерческие сценарии.',
    metrics: { overall: 'Общий', accuracy: 'Точность', speed: 'Скорость', languages: 'Языки' },
    langSelect: 'Все языки',
    familySelect: 'Все семейства',
    catalogTitle: 'Полный каталог моделей',
    catalogSub: 'Все модели из каталога Handy с переходом на отдельную страницу.',
    sourcesTitle: 'Откуда берутся данные',
    sourcesSub: 'Transcribe Arena построен на основе курируемого каталога Handy, upstream-репозиториев моделей и документации.',
    sourceHandyTitle: 'Репозиторий Handy на GitHub',
    sourceHandyMeta: 'Основной production-источник. Мы используем каталог Handy и его логику курирования вместо сырого поиска по моделям.',
    sourceHandyNote: 'Включает генерацию каталога, редакционные описания, рекомендованные модели и обновления релизов.',
    sourceHfTitle: 'Hugging Face · handy-computer',
    sourceHfMeta: 'Реальный слой хранения и загрузки артефактов моделей: GGUF-файлы, квантованные варианты, карточки моделей и метаданные репозиториев.',
    sourceHfNote: 'Полезно для ссылок, скачиваний, лайков, инвентаря квантов и проверки артефактов.',
    sourceDocsTitle: 'Документация transcribe.cpp',
    sourceDocsMeta: 'Техническая документация по семействам моделей, архитектурам и будущим страницам методологии.',
    sourceDocsNote: 'Лучший источник для более подробных описаний семейств, чем короткий текст каталога.',
    methodologyTitle: 'Методология',
    methodologyIntro: 'Этот сайт — каталог-арена, а не live-benchmark. Оценки взяты из курируемого каталога Handy.',
    methodologyScores: 'Handy присваивает каждой модели две редакционные оценки:',
    accuracyLabel: 'Оценка точности',
    speedLabel: 'Оценка скорости',
    scoreRange: 'Обе шкалы от 0 до 100. Чем выше, тем лучше.',
    scoreSource: 'Эти числа отражают собственное курирование и редакционное мнение Handy, а не независимый замер WER/CER на стандартных датасетах.',
    scoreUsage: 'Используйте их как направляющий фильтр при сравнении семейств, а не как финальную метрику закупки.',
    methodologyFuture: 'В будущей версии появятся живые прогоны транскрипции, side-by-side сэмплы и замеренная латентность.',
    methodologyUpdated: 'Каталог синхронизирован с',
    faqTitle: 'FAQ',
    faqSub: 'Вопросы, на которые публичный сайт должен отвечать пользователям, выбирающим модели транскрипции.',
    ctaTitle: 'Хотите оценить свою модель?',
    ctaSub: 'Структура арены готова к живым тестам транскрипции, side-by-side сравнениям и paid-сценариям.',
    exploreCatalog: 'Открыть каталог',
    openCatalog: 'Открыть каталог моделей',
    openModelPage: 'Открыть страницу модели →',
    downloadHF: 'Скачать на Hugging Face →',
    share: 'Поделиться',
    copied: 'Скопировано!',
    footerLeaderboards: 'Рейтинги',
    footerCatalog: 'Каталог',
    footerSources: 'Источники',
    footerFAQ: 'FAQ',
    metricLabel: 'метрика',
    selectedModel: 'Выбранная модель',
    subsections: 'Подразделы',
    sidebarNote: 'У каждого кластера свой рейтинг и своя scatter-карта. Цель — избежать одной перегруженной мега-диаграммы и сделать каждое семейство возможностей читаемым.',
    landscapeSub: 'Scatter-карта только для этого кластера: точность по Y, скорость по X, размер точки по языковому покрытию.',
    leaderboardSub: 'Широкий кластерный рейтинг. Каждая модель открывает отдельную страницу.',
    topAccuracy: 'Лидеры по точности',
    fastest: 'Самые быстрые',
    langCoverage: 'Лидеры по языковому покрытию',
    tableModel: 'Модель',
    tableFamily: 'Семейство',
    tableLanguages: 'Языки',
    tableCapabilities: 'Возможности',
    tableAccuracy: 'Точность',
    tableSpeed: 'Скорость',
    tableUse: 'Назначение',
    baseModel: 'Базовая модель',
    license: 'Лицензия',
    suggestedFit: 'Рекомендуемое применение',
    overall: 'Общий',
    noModels: 'Нет моделей в этом фильтре кластера',
    noDesc: 'Описание отсутствует.',
    generalUse: 'Общее применение',
    generalASR: 'Общее ASR',
  }
};

const MODELS = (window.HANDY_MODELS || []).map((m, index) => {
  const primaryFile = pickPrimaryFile(m);
  return {
    ...m,
    primary_quant: m.primary_quant || primaryFile?.quant || m.default_quant || '—',
    primary_file_size_bytes: m.primary_file_size_bytes || primaryFile?.size_bytes || null,
    use_cases: Array.isArray(m.use_cases) && m.use_cases.length ? m.use_cases : deriveUseCases(m),
    overall_score: Math.round(((m.accuracy_score || 0) * 0.58 + (m.speed_score || 0) * 0.22 + Math.min(m.language_count || 0, 100) * 0.20) * 10) / 10,
    paletteIndex: index % 6,
  };
});

// Compute accuracy rank (1 = highest accuracy)
const sortedByAcc = [...MODELS].sort((a, b) => (b.accuracy_score || 0) - (a.accuracy_score || 0));
MODELS.forEach(m => { m.accuracy_rank = sortedByAcc.findIndex(x => x.id === m.id) + 1; });

const STATE = {
  globalMetric: 'overall',
  language: 'all',
  family: 'all',
  capability: 'all',
  searchQuery: '',
  compareIds: [],
  selectedIds: {},
  clusterSubfilters: {},
  uiLang: 'en',
};

const COLORS = ['#315fe8', '#5b97a4', '#be9343', '#8f7dc0', '#bb7858', '#be666d'];
const tooltip = document.getElementById('tooltip');
const heroMetrics = document.getElementById('heroMetrics');
const clusterContainer = document.getElementById('clusterContainer');
const languageSelect = document.getElementById('languageSelect');
const familySelect = document.getElementById('familySelect');
const catalogRows = document.getElementById('catalogRows');
const catalogCount = document.getElementById('catalogCount');
const langToggle = document.getElementById('langToggle');
const capabilitySelect = document.getElementById('capabilitySelect');
const searchInput = document.getElementById('searchInput');
const comparePanel = document.getElementById('comparePanel');
const compareCount = document.getElementById('compareCount');

const CATALOG_META = window.HANDY_MODELS && window.HANDY_MODELS.length ? {
  source: 'https://github.com/cjpais/Handy',
  generated_at: window.HANDY_MODELS[0]._generated_at || window.HANDY_MODELS[0].generated_at || '2026-08-04',
} : { source: 'https://github.com/cjpais/Handy', generated_at: '2026-08-04' };

const CLUSTERS = [
  {
    id: 'streaming',
    title: 'Audio · streaming & live transcription',
    titleRu: 'Аудио · потоковая и живая транскрипция',
    description: 'Models for realtime or near-realtime speech capture. Prioritize streaming support, low latency, and practical turnaround.',
    descriptionRu: 'Модели для realtime- или near-realtime-захвата речи. Приоритет: потоковая поддержка, низкая латентность и практичная скорость отклика.',
    subfilters: [
      { id: 'all', label: 'All live-capable', labelRu: 'Все live-способные', predicate: (m) => m.capabilities?.streaming || m.speed_score >= 80 },
      { id: 'streaming', label: 'Streaming only', labelRu: 'Только потоковые', predicate: (m) => m.capabilities?.streaming },
      { id: 'fast', label: 'Fastest', labelRu: 'Самые быстрые', predicate: (m) => (m.speed_score || 0) >= 85 },
    ],
    defaultMetric: 'speed',
  },
  {
    id: 'multilingual',
    title: 'Languages · multilingual coverage',
    titleRu: 'Языки · мультиязычное покрытие',
    description: 'Models with broad language support, cross-market usefulness, and strong fit for multilingual product surfaces.',
    descriptionRu: 'Модели с широким языковым покрытием, кросс-рыночной полезностью и хорошей подходящестью для мультиязычных продуктов.',
    subfilters: [
      { id: 'all', label: 'All multilingual', labelRu: 'Все мультиязычные', predicate: (m) => (m.language_count || 0) >= 10 },
      { id: 'wide', label: '50+ languages', labelRu: '50+ языков', predicate: (m) => (m.language_count || 0) >= 50 },
      { id: 'detect', label: 'Language detect', labelRu: 'Определение языка', predicate: (m) => m.capabilities?.lang_detect },
    ],
    defaultMetric: 'languages',
  },
  {
    id: 'translation',
    title: 'Translation · speech-to-translation capable',
    titleRu: 'Перевод · модели с поддержкой перевода речи',
    description: 'Models that can directly support translation-like workflows or cross-language output paths.',
    descriptionRu: 'Модели, которые могут поддерживать сценарии перевода речи или кросс-языковые выходные потоки.',
    subfilters: [
      { id: 'all', label: 'All translation', labelRu: 'Все с переводом', predicate: (m) => m.capabilities?.translate },
      { id: 'fast', label: 'Fast translation', labelRu: 'Быстрый перевод', predicate: (m) => m.capabilities?.translate && (m.speed_score || 0) >= 75 },
      { id: 'accurate', label: 'Accurate translation', labelRu: 'Точный перевод', predicate: (m) => m.capabilities?.translate && (m.accuracy_score || 0) >= 88 },
    ],
    defaultMetric: 'accuracy',
  },
  {
    id: 'lightweight',
    title: 'On-device · lightweight & low-footprint',
    titleRu: 'На устройстве · лёгкие и компактные',
    description: 'Smaller or faster models that make sense for weak hardware, local deployment, or quick experimentation.',
    descriptionRu: 'Маленькие или быстрые модели, которые имеют смысл на слабом железе, локальном деплое или для быстрых экспериментов.',
    subfilters: [
      { id: 'all', label: 'All lightweight', labelRu: 'Все лёгкие', predicate: (m) => (m.primary_file_size_bytes || 0) <= 1_000_000_000 || (m.speed_score || 0) >= 85 },
      { id: 'sub500', label: '<500 MB', labelRu: '<500 МБ', predicate: (m) => (m.primary_file_size_bytes || 0) <= 500_000_000 },
      { id: 'sub1gb', label: '<1 GB', labelRu: '<1 ГБ', predicate: (m) => (m.primary_file_size_bytes || 0) <= 1_000_000_000 },
    ],
    defaultMetric: 'speed',
  },
  {
    id: 'quality',
    title: 'Quality · high-accuracy leaderboard',
    titleRu: 'Качество · рейтинг по точности',
    description: 'Accuracy-first view for heavier offline transcription or premium transcription products.',
    descriptionRu: 'Вид с приоритетом точности для тяжёлых офлайн-транскрипций или премиальных продуктов.',
    subfilters: [
      { id: 'all', label: 'All quality-first', labelRu: 'Все quality-first', predicate: (m) => (m.accuracy_score || 0) >= 85 },
      { id: '90plus', label: '90+ accuracy', labelRu: '90+ точность', predicate: (m) => (m.accuracy_score || 0) >= 90 },
      { id: 'recommended', label: 'Recommended picks', labelRu: 'Рекомендованные', predicate: (m) => !!m.recommended },
    ],
    defaultMetric: 'accuracy',
  },
  {
    id: 'specialists',
    title: 'Families · specialist clusters',
    titleRu: 'Семейства · специализированные кластеры',
    description: 'Family-driven view for whisper, gigaam, voxtral, parakeet, moonshine and others — useful when designing orchestration logic.',
    descriptionRu: 'Вид по семействам: whisper, gigaam, voxtral, parakeet, moonshine и другие — полезно при проектировании оркестрации.',
    subfilters: [
      { id: 'all', label: 'All families', labelRu: 'Все семейства', predicate: () => true },
      { id: 'whisper', label: 'Whisper family', labelRu: 'Семейство Whisper', predicate: (m) => m.family === 'whisper' },
      { id: 'gigaam', label: 'GigaAM family', labelRu: 'Семейство GigaAM', predicate: (m) => m.family === 'gigaam' },
      { id: 'parakeet', label: 'Parakeet family', labelRu: 'Семейство Parakeet', predicate: (m) => m.family === 'parakeet' },
      { id: 'moonshine', label: 'Moonshine family', labelRu: 'Семейство Moonshine', predicate: (m) => m.family === 'moonshine' },
      { id: 'voxtral', label: 'Voxtral family', labelRu: 'Семейство Voxtral', predicate: (m) => m.family === 'voxtral' },
    ],
    defaultMetric: 'overall',
  },
];

function t(key) {
  const tr = I18N[STATE.uiLang];
  if (!tr) return key;
  const val = tr[key];
  if (val === undefined) return I18N.en[key] !== undefined ? I18N.en[key] : key;
  return val;
}

function uniq(values) { return [...new Set(values)].sort((a, b) => String(a).localeCompare(String(b))); }
function metricValue(model, metric) {
  if (metric === 'accuracy') return model.accuracy_score || 0;
  if (metric === 'speed') return model.speed_score || 0;
  if (metric === 'languages') return model.language_count || 0;
  return model.overall_score || 0;
}
function sortModels(models, metric) {
  return [...models].sort((a, b) => metricValue(b, metric) - metricValue(a, metric));
}
function formatBytes(bytes) {
  if (!bytes) return '—';
  const gb = bytes / (1024 ** 3);
  if (gb >= 1) return gb.toFixed(2) + ' GB';
  return (bytes / (1024 ** 2)).toFixed(0) + ' MB';
}
function capabilityChips(m) {
  const caps = [];
  if (m.capabilities?.streaming) caps.push('streaming');
  if (m.capabilities?.translate) caps.push('translation');
  if (m.capabilities?.lang_detect) caps.push('lang detect');
  if (m.capabilities?.timestamps) caps.push('timestamps: ' + m.capabilities.timestamps);
  return caps;
}
function modelHref(model) { return `model.html?slug=${encodeURIComponent(model.slug)}`; }
function hfDownloadUrl(model, filename) {
  return `https://huggingface.co/${model.id}/resolve/main/${filename}`;
}
function hfDefaultDownloadUrl(model) {
  const files = model.files || [];
  const preferred = model.default_quant || 'Q8_0';
  const file = files.find(f => f.quant === preferred) || files.find(f => String(f.quant || '').includes('Q8')) || files[0];
  return file ? hfDownloadUrl(model, file.filename) : `https://huggingface.co/${model.id}`;
}

function hfHref(model) { return model.huggingface_url || `https://huggingface.co/${model.id}`; }
function populateFilters() {
  languageSelect.innerHTML = `<option value="all">${t('langSelect')}</option>`;
  for (const lang of uniq(MODELS.flatMap(m => m.languages || []))) {
    const opt = document.createElement('option');
    opt.value = lang; opt.textContent = lang.toUpperCase();
    languageSelect.appendChild(opt);
  }
  familySelect.innerHTML = `<option value="all">${t('familySelect')}</option>`;
  for (const fam of uniq(MODELS.map(m => m.family).filter(Boolean))) {
    const opt = document.createElement('option');
    opt.value = fam; opt.textContent = fam;
    familySelect.appendChild(opt);
  }
  languageSelect.value = STATE.language;
  familySelect.value = STATE.family;
}
function globallyFilteredModels() {
  return MODELS.filter(m => {
    const languageOk = STATE.language === 'all' || (m.languages || []).includes(STATE.language);
    const familyOk = STATE.family === 'all' || m.family === STATE.family;
    const capabilityOk = STATE.capability === 'all' || (m.capabilities || {})[STATE.capability];
    const q = STATE.searchQuery.toLowerCase();
    const searchOk = !q || m.name.toLowerCase().includes(q) || m.family.toLowerCase().includes(q) || (m.description || '').toLowerCase().includes(q);
    return languageOk && familyOk && capabilityOk && searchOk;
  });
}
function renderHeroMetrics(models) {
  const languages = uniq(models.flatMap(m => m.languages || [])).length;
  const metrics = [
    [t('metrics').models || 'Models', models.length],
    [t('metrics').languages || 'Languages', languages],
    [t('metrics').streaming || 'Streaming', models.filter(m => m.capabilities?.streaming).length],
    [t('metrics').translation || 'Translation', models.filter(m => m.capabilities?.translate).length],
    [t('metrics').langDetect || 'Lang detect', models.filter(m => m.capabilities?.lang_detect).length],
    [t('metrics').families || 'Families', uniq(models.map(m => m.family).filter(Boolean)).length],
  ];
  heroMetrics.innerHTML = metrics.map(([k, v]) => `<div class="metric-box"><div class="metric-k">${k}</div><div class="metric-v">${v}</div></div>`).join('');
}
function showTooltip(evt, html) {
  tooltip.innerHTML = html;
  tooltip.style.opacity = '1';
  tooltip.style.transform = 'translateY(0)';
  tooltip.style.left = (evt.clientX + 14) + 'px';
  tooltip.style.top = (evt.clientY + 14) + 'px';
}
function hideTooltip() { tooltip.style.opacity = '0'; tooltip.style.transform = 'translateY(6px)'; }
function topPicks(models, metric, n=8) { return sortModels(models, metric).slice(0,n); }
function clusterModels(cluster, models) {
  const active = STATE.clusterSubfilters[cluster.id] || cluster.subfilters[0].id;
  const filter = cluster.subfilters.find(f => f.id === active) || cluster.subfilters[0];
  return models.filter(filter.predicate);
}
function clusterTitle(cluster) { return STATE.uiLang === 'ru' && cluster.titleRu ? cluster.titleRu : cluster.title; }
function clusterDesc(cluster) { return STATE.uiLang === 'ru' && cluster.descriptionRu ? cluster.descriptionRu : cluster.description; }
function subfilterLabel(f) { return STATE.uiLang === 'ru' && f.labelRu ? f.labelRu : f.label; }
function metricName(metric) {
  const names = t('metrics');
  return names[metric] || metric;
}
function renderRankingCard(cluster, models, metric) {
  const rows = topPicks(models, metric, 10);
  const max = Math.max(...rows.map(m => metricValue(m, metric)), 1);
  return `
    <div class="card wide-panel">
      <div class="panel-head">
        <div>
          <div class="panel-title">${clusterTitle(cluster)} ${t('leaderboardSub') ? t('leaderboardSub') : 'leaderboard'}</div>
          <div class="panel-sub">${t('leaderboardSub')}</div>
        </div>
        <div class="badge">${t('metricLabel')}: ${metricName(metric)}</div>
      </div>
      <div class="rank-grid">
        ${rows.map((m, idx) => {
          const width = (metricValue(m, metric)/max)*100;
          return `
            <a class="rank-row rank-row-button notranslate" translate="no" href="${modelHref(m)}">
              <div>
                <div class="rank-name">${idx+1}. ${m.name}</div>
                <div class="rank-meta"><span>${m.family}</span><span>${m.language_count} ${STATE.uiLang === 'ru' ? 'яз' : 'lang'}</span><span>${m.parameters || '—'}</span></div>
              </div>
              <div class="score">${metricValue(m, metric)}</div>
              <div class="track"><div class="fill fill-${m.paletteIndex}" style="width:${width}%"></div></div>
            </a>`;
        }).join('')}
      </div>
    </div>`;
}
function renderSelectedCard(cluster, models, metric) {
  if (!models.length) return `<div class="card selected-card notranslate" translate="no"><div class="detail-name">${t('noModels')}</div></div>`;
  const current = models.find(m => m.id === STATE.selectedIds[cluster.id]) || sortModels(models, metric)[0];
  STATE.selectedIds[cluster.id] = current.id;
  const caps = capabilityChips(current);
  return `
    <div class="card selected-card notranslate" translate="no">
      <div class="eyebrow">${t('selectedModel')}</div>
      <div class="detail-name">${current.name}</div>
      <div class="detail-desc">${current.description || t('noDesc')}</div>
      <div class="badge-row">
        <span class="badge">${current.family}</span>
        <span class="badge">${current.architecture}</span>
        <span class="badge">${current.parameters || '—'}</span>
        <span class="badge">${current.language_count} ${STATE.uiLang === 'ru' ? 'языков' : 'languages'}</span>
        <span class="badge">${current.primary_quant || '—'} · ${formatBytes(current.primary_file_size_bytes)}</span>
      </div>
      <div class="detail-grid">
        <div class="mini-card"><div class="mini-k">${t('overall')}</div><div class="mini-v">${current.overall_score}</div></div>
        <div class="mini-card"><div class="mini-k">${t('tableAccuracy')}</div><div class="mini-v">${current.accuracy_rank || '—'}${rankSuffix(current.accuracy_rank)}</div></div>
        <div class="mini-card"><div class="mini-k">${t('tableSize') || 'Size'}</div><div class="mini-v">${current.parameters || '—'}</div></div>
        <div class="mini-card"><div class="mini-k">${t('tableUse')}</div><div class="mini-v" style="font-size:14px;line-height:1.35;">${(current.use_cases || []).slice(0,2).join('<br>') || t('generalASR')}</div></div>
      </div>
      <div class="pill-row" style="margin-top:14px;">${caps.map(c => `<span class="pill">${c}</span>`).join('')}</div>
      <div class="footer-note" style="margin-top:14px;">
        <b>${t('baseModel')}:</b> ${current.base_model || '—'}<br>
        <b>${t('license')}:</b> ${current.license || '—'}<br>
        <b>${t('suggestedFit')}:</b> ${(current.use_cases || []).join(', ') || t('generalUse')}<br>
        <b><a class="model-link" href="${modelHref(current)}">${t('openModelPage')}</a></b><br>
        <b><a class="model-link" href="${hfHref(current)}" target="_blank" rel="noreferrer">${t('downloadHF')}</a></b>
      </div>
    </div>`;
}
function renderScatter(cluster, models) {
  const width = 960, height = 440;
  const pad = { l: 60, r: 24, t: 20, b: 58 };
  const plotW = width - pad.l - pad.r;
  const plotH = height - pad.t - pad.b;
  const maxLang = Math.max(...models.map(m => m.language_count || 1), 1);
  const x = v => pad.l + (v / 100) * plotW;
  const y = v => pad.t + ((100 - v) / 100) * plotH;
  const r = v => 5 + ((v / maxLang) * 12);
  const selected = models.find(m => m.id === STATE.selectedIds[cluster.id]);
  const grid = [0,25,50,75,100];
  return `
    <div class="card wide-panel">
      <div class="panel-head">
        <div>
          <div class="panel-title">${clusterTitle(cluster)} · ${STATE.uiLang === 'ru' ? 'ландшафт предпочтений' : 'preference landscape'}</div>
          <div class="panel-sub">${t('landscapeSub')}</div>
        </div>
      </div>
      <div class="chart-wrap">
        <svg viewBox="0 0 ${width} ${height}" data-scatter="${cluster.id}">
          ${grid.map(v => `<line x1="${x(v)}" y1="${pad.t}" x2="${x(v)}" y2="${height-pad.b}" stroke="#e5ddd0" stroke-width="1"></line>`).join('')}
          ${grid.map(v => `<line x1="${pad.l}" y1="${y(v)}" x2="${width-pad.r}" y2="${y(v)}" stroke="#e5ddd0" stroke-width="1"></line>`).join('')}
          <line x1="${pad.l}" y1="${height-pad.b}" x2="${width-pad.r}" y2="${height-pad.b}" stroke="#a9a39a" stroke-width="1.4"></line>
          <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${height-pad.b}" stroke="#a9a39a" stroke-width="1.4"></line>
          <text x="${width/2}" y="${height-14}" text-anchor="middle" fill="#667085" font-size="12">${STATE.uiLang === 'ru' ? 'Оценка скорости →' : 'Speed score →'}</text>
          <text x="16" y="${height/2}" text-anchor="middle" fill="#667085" font-size="12" transform="rotate(-90 16 ${height/2})">${STATE.uiLang === 'ru' ? 'Оценка точности →' : 'Accuracy score →'}</text>
          ${grid.map(v => `<text x="${x(v)}" y="${height-pad.b+18}" text-anchor="middle" fill="#98a2b3" font-size="11">${v}</text>`).join('')}
          ${grid.map(v => `<text x="${pad.l-10}" y="${y(v)+4}" text-anchor="end" fill="#98a2b3" font-size="11">${v}</text>`).join('')}
          ${(models || []).map(m => {
            const isSelected = selected && selected.id === m.id;
            const color = COLORS[m.paletteIndex];
            return `<a href="${modelHref(m)}"><circle class="scatter-node" data-cluster="${cluster.id}" data-model="${m.id}" cx="${x(m.speed_score || 0)}" cy="${y(m.accuracy_score || 0)}" r="${r(m.language_count || 1)}" fill="${color}" fill-opacity="${isSelected ? '.95':'.78'}" stroke="${isSelected ? '#1f2937':'#fff'}" stroke-width="${isSelected ? '2.4':'1.2'}"></circle></a>`;
          }).join('')}
        </svg>
      </div>
    </div>`;
}
function renderClusterCards(cluster, models, metric) {
  const byAccuracy = topPicks(models, 'accuracy', 3);
  const bySpeed = topPicks(models, 'speed', 3);
  const byLanguages = topPicks(models, 'languages', 3);
  const sections = [
    [t('topAccuracy'), byAccuracy],
    [t('fastest'), bySpeed],
    [t('langCoverage'), byLanguages],
  ];
  return `
    <div class="cluster-cards">
      ${sections.map(([title, rows]) => `
        <div class="card small-card">
          <div class="small-title">${title}</div>
          ${rows.map((m, i) => `<div class="notranslate" translate="no" style="padding:8px 0; border-top:${i ? '1px solid var(--border)' : 'none'}"><a class="model-link" href="${modelHref(m)}"><b>${m.name}</b></a><div class="small-meta">${m.family} · rank ${m.accuracy_rank}${rankSuffix(m.accuracy_rank)} · ${m.parameters || '—'} · ${m.language_count} ${STATE.uiLang === 'ru' ? 'яз' : 'lang'}</div></div>`).join('')}
        </div>`).join('')}
    </div>`;
}
function renderClusterSection(cluster, allModels) {
  const sectionId = cluster.id;
  const activeSub = STATE.clusterSubfilters[sectionId] || cluster.subfilters[0].id;
  STATE.clusterSubfilters[sectionId] = activeSub;
  const metric = cluster.defaultMetric || STATE.globalMetric;
  const models = clusterModels(cluster, allModels);
  const selectedHtml = renderSelectedCard(cluster, models, metric);
  return `
    <section class="card cluster-section" id="${cluster.id}">
      <div class="cluster-head">
        <div>
          <div class="cluster-title">${clusterTitle(cluster)}</div>
          <div class="cluster-desc">${clusterDesc(cluster)}</div>
        </div>
        <div class="badge">${models.length} ${STATE.uiLang === 'ru' ? 'моделей' : 'models'}</div>
      </div>
      <div class="cluster-grid">
        <aside class="cluster-sidebar">
          <div class="sidebar-title">${t('subsections')}</div>
          <div class="subfilter-list">
            ${cluster.subfilters.map(filter => `<button class="subfilter-btn ${filter.id === activeSub ? 'active' : ''}" data-cluster="${cluster.id}" data-subfilter="${filter.id}">${subfilterLabel(filter)}</button>`).join('')}
          </div>
          <div class="sidebar-note">${t('sidebarNote')}</div>
        </aside>
        <div class="cluster-content">
          <div class="cluster-top-grid">
            ${renderRankingCard(cluster, models, metric)}
            ${selectedHtml}
          </div>
          ${renderScatter(cluster, models)}
          ${renderClusterCards(cluster, models, metric)}
        </div>
      </div>
    </section>`;
}
function renderActiveFilters() {
  const container = document.getElementById('activeFilters');
  if (!container) return;
  const chips = [];
  if (STATE.language !== 'all') chips.push({ label: (STATE.uiLang === 'ru' ? 'Язык: ' : 'Language: ') + STATE.language, type: 'language' });
  if (STATE.family !== 'all') chips.push({ label: (STATE.uiLang === 'ru' ? 'Семейство: ' : 'Family: ') + STATE.family, type: 'family' });
  if (STATE.capability !== 'all') chips.push({ label: (STATE.uiLang === 'ru' ? 'Возможность: ' : 'Capability: ') + STATE.capability, type: 'capability' });
  if (STATE.searchQuery) chips.push({ label: (STATE.uiLang === 'ru' ? 'Поиск: ' : 'Search: ') + STATE.searchQuery, type: 'search' });
  container.innerHTML = chips.map(c => 
    `<div class="filter-chip">${c.label}<button data-filter-type="${c.type}" title="Remove filter">×</button></div>`).join('');
  container.querySelectorAll('button[data-filter-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.filterType;
      if (type === 'language') { STATE.language = 'all'; languageSelect.value = 'all'; }
      if (type === 'family') { STATE.family = 'all'; familySelect.value = 'all'; }
      if (type === 'capability') { STATE.capability = 'all'; capabilitySelect.value = 'all'; }
      if (type === 'search') { STATE.searchQuery = ''; searchInput.value = ''; }
      updateUrlParams();
      render();
    });
  });
}
function renderCatalog(models) {
  const rows = sortModels(models, STATE.globalMetric);
  catalogCount.textContent = `${rows.length} ${STATE.uiLang === 'ru' ? 'моделей' : 'models'}`;
  catalogRows.innerHTML = rows.map(m => `
    <tr class="notranslate" translate="no">
      <td><input type="checkbox" class="compare-check" value="${m.id}" ${STATE.compareIds.includes(m.id) ? 'checked' : ''} title="Add to compare"></td>
      <td>
        <a class="table-name model-link" href="${modelHref(m)}">${m.name}</a>
        <div class="tiny">${m.description || ''}</div>
      </td>
      <td><div>${m.family}</div><div class="tiny">${m.architecture} · ${m.parameters || '—'}</div></td>
      <td><div>${m.language_count}</div><div class="tiny">${(m.languages || []).slice(0,7).join(', ')}${m.language_count > 7 ? '…' : ''}</div></td>
      <td><div>${capabilityChips(m).slice(0,3).join(', ') || 'basic'}</div><div class="tiny">${m.primary_quant || '—'} · ${formatBytes(m.primary_file_size_bytes)}</div></td>
      <td>${m.accuracy_rank || "—"}${rankSuffix(m.accuracy_rank)}</td>
      <td>${m.parameters || "—"}</td>
      <td>${(m.use_cases || []).slice(0,2).join(' · ') || t('generalASR')}</td>
      <td><a class="dl-btn" href="${hfDefaultDownloadUrl(m)}" target="_blank" rel="noreferrer" download>Download ↓</a></td>
    </tr>`).join('');
  document.querySelectorAll('.compare-check').forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.checked) {
        if (!STATE.compareIds.includes(cb.value)) {
          if (STATE.compareIds.length >= 3) {
            alert(STATE.uiLang === 'ru' ? 'Можно выбрать максимум 3 модели' : 'You can compare up to 3 models');
            cb.checked = false;
            return;
          }
          STATE.compareIds.push(cb.value);
        }
      } else {
        STATE.compareIds = STATE.compareIds.filter(id => id !== cb.value);
      }
      updateCompare();
      updateUrlParams();
    });
  });
}
function updateCompare() {
  compareCount.textContent = `${STATE.compareIds.length} selected`;
  if (!STATE.compareIds.length) {
    comparePanel.innerHTML = `<p style="color:var(--muted);line-height:1.65;margin:0;">${STATE.uiLang === 'ru' ? 'Нет выбранных моделей. Используйте чекбоксы в таблице каталога, чтобы добавить модели сюда.' : 'No models selected. Use the checkboxes in the catalog table to add models here.'}</p>`;
    return;
  }
  const selected = STATE.compareIds.map(id => MODELS.find(m => m.id === id)).filter(Boolean);
  const maxWidth = 100;
  const maxAccuracy = Math.max(...selected.map(m => m.accuracy_score || 0), 1);
  const maxSpeed = Math.max(...selected.map(m => m.speed_score || 0), 1);
  const rows = [
    ['Model', selected.map(m => `<a class="model-link" href="${modelHref(m)}">${m.name}</a>`)],
    ['Family', selected.map(m => m.family)],
    ['Parameters', selected.map(m => m.parameters || '—')],
    ['Architecture', selected.map(m => m.architecture)],
    ['Languages', selected.map(m => `${m.language_count} (${(m.languages || []).slice(0,5).join(', ')}${m.language_count > 5 ? '…' : ''})`)],
    ['Accuracy rank', selected.map(m => `<div style="display:flex;align-items:center;gap:8px;"><span style="min-width:28px;font-weight:700;">${m.accuracy_rank || '—'}${rankSuffix(m.accuracy_rank)}</span><div class="track" style="flex:1;max-width:${maxWidth}px;"><div class="fill fill-${m.paletteIndex}" style="width:${((m.accuracy_score || 0)/maxAccuracy)*100}%"></div></div></div>`)],
    ['Size', selected.map(m => `<div style="display:flex;align-items:center;gap:8px;"><span style="min-width:28px;font-weight:700;">${m.parameters || '—'}</span><div class="track" style="flex:1;max-width:${maxWidth}px;"><div class="fill fill-${m.paletteIndex}" style="width:${((m.speed_score || 0)/maxSpeed)*100}%"></div></div></div>`)],
    ['Size', selected.map(m => formatBytes(m.primary_file_size_bytes))],
    ['Primary quant', selected.map(m => m.primary_quant || '—')],
    ['Capabilities', selected.map(m => capabilityChips(m).join(', ') || 'basic')],
    ['License', selected.map(m => m.license || '—')],
    ['Download', selected.map(m => `<a class="model-link" href="${hfHref(m)}" target="_blank" rel="noreferrer">Hugging Face ↗</a>`)],
  ];
  const headers = rows[0][1];
  const tableRows = rows.slice(1).map(([label, cells]) => `
    <tr>
      <td style="font-weight:700;color:var(--text);">${label}</td>
      ${cells.map(c => `<td style="color:var(--muted);line-height:1.55;">${c}</td>`).join('')}
    </tr>`).join('');
  comparePanel.innerHTML = `
    <div style="overflow-x:auto;">
      <table style="min-width:100%;border-collapse:separate;border-spacing:0;">
        <thead><tr><th style="text-align:left;padding:12px;border-bottom:1px solid var(--border);"></th>${headers.map(h => `<th style="text-align:left;padding:12px;border-bottom:1px solid var(--border);min-width:160px;">${h}</th>`).join('')}</tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>
    <button class="share-btn" id="clearCompare" style="margin-top:14px;">${STATE.uiLang === 'ru' ? 'Очистить сравнение' : 'Clear comparison'}</button>
  `;
  document.getElementById('clearCompare').addEventListener('click', () => {
    STATE.compareIds = [];
    render();
  });
}
function attachScatterHandlers(models) {
  document.querySelectorAll('.scatter-node').forEach(node => {
    const model = MODELS.find(m => m.id === node.dataset.model);
    const clusterId = node.dataset.cluster;
    node.addEventListener('mouseenter', evt => showTooltip(evt, `<b>${model.name}</b><br>${model.family} · ${model.parameters || '—'}<br>${t('tableAccuracy')}: ${model.accuracy_rank || '—'}${rankSuffix(model.accuracy_rank)} · size: ${model.parameters || '—'}<br>${t('tableLanguages')}: ${model.language_count}`));
    node.addEventListener('mousemove', evt => showTooltip(evt, `<b>${model.name}</b><br>${model.family} · ${model.parameters || '—'}<br>${t('tableAccuracy')}: ${model.accuracy_rank || '—'}${rankSuffix(model.accuracy_rank)} · size: ${model.parameters || '—'}<br>${t('tableLanguages')}: ${model.language_count}`));
    node.addEventListener('mouseleave', hideTooltip);
    node.addEventListener('click', () => {
      STATE.selectedIds[clusterId] = model.id;
      render();
    });
  });
}
function updateStaticText() {
  document.querySelector('.eyebrow').textContent = t('eyebrow');
  document.querySelector('.hero-copy h1').textContent = t('heroTitle');
  document.querySelector('.hero-copy p').innerHTML = t('heroText');
  document.querySelector('.secondary-label').textContent = t('clustersLabel');
  document.querySelector('#catalog .panel-title').textContent = t('catalogTitle');
  document.querySelector('#catalog .panel-sub').textContent = t('catalogSub');
  document.querySelector('#sources .panel-title').textContent = t('sourcesTitle');
  document.querySelector('#sources .panel-sub').textContent = t('sourcesSub');
  const sourceCards = document.querySelectorAll('#sources .small-card');
  if (sourceCards.length >= 3) {
    sourceCards[0].querySelector('.small-title').textContent = t('sourceHandyTitle');
    sourceCards[0].querySelector('.small-meta').textContent = t('sourceHandyMeta');
    sourceCards[0].querySelector('.footer-note').innerHTML = `${t('sourceHandyNote')}<br><br><a class="model-link" href="https://github.com/cjpais/Handy" target="_blank" rel="noreferrer">Open cjpais/Handy →</a>`;
    if (sourceCards[1]) {
      var hfTitle = sourceCards[1].querySelector('.small-title');
      if (hfTitle) hfTitle.textContent = t('sourceHfTitle');
      var hfMeta = sourceCards[1].querySelector('.small-meta');
      if (hfMeta) hfMeta.textContent = t('sourceHfMeta');
      var hfNote = sourceCards[1].querySelector('.footer-note');
      if (hfNote) hfNote.innerHTML = t('sourceHfNote');
    }
    sourceCards[2].querySelector('.small-title').textContent = t('sourceDocsTitle');
    sourceCards[2].querySelector('.small-meta').textContent = t('sourceDocsMeta');
    sourceCards[2].querySelector('.footer-note').innerHTML = `${t('sourceDocsNote')}<br><br><a class="model-link" href="https://github.com/handy-computer/transcribe.cpp/tree/main/docs/models" target="_blank" rel="noreferrer">Open docs/models →</a>`;
  }
  document.querySelector('#methodology .panel-title').textContent = t('methodologyTitle');
  document.querySelector('#methodology .panel-sub').textContent = STATE.uiLang === 'ru' ? 'Как формируются оценки и как читать эту каталог-арену.' : 'How scores are produced and how to read this catalog arena.';
  const methodContent = document.querySelector('#methodology > div:last-child');
  if (methodContent) {
    methodContent.innerHTML = STATE.uiLang === 'ru' ? `
      <p style="color:var(--muted);line-height:1.65;margin:0 0 14px;">Этот сайт — каталог-арена, а не live-benchmark. Оценки взяты из курируемого каталога Handy.</p>
      <ul style="color:var(--muted);line-height:1.7;margin:0 0 14px;padding-left:20px;">
        <li><b>Оценка точности</b> — шкала 0–100. Чем выше, тем лучше.</li>
        <li><b>Оценка скорости</b> — шкала 0–100. Чем выше, тем быстрее.</li>
      </ul>
      <p style="color:var(--muted);line-height:1.65;margin:0 0 10px;">Эти числа отражают собственное курирование и редакционное мнение Handy, а не независимый замер WER/CER на стандартных датасетах.</p>
      <p style="color:var(--muted);line-height:1.65;margin:0 0 10px;">Используйте их как направляющий фильтр при сравнении семейств, а не как финальную метрику закупки.</p>
      <p style="color:var(--muted);line-height:1.65;margin:0;">В будущей версии появятся живые прогоны транскрипции, side-by-side сэмплы и замеренная латентность.</p>
      <div class="footer-note" style="margin-top:16px;">Каталог синхронизирован с <a class="model-link" href="https://github.com/cjpais/Handy" target="_blank" rel="noreferrer">cjpais/Handy</a>.</div>
    ` : `
      <p style="color:var(--muted);line-height:1.65;margin:0 0 14px;">This site is a catalog arena, not a live benchmark. The scores come from Handy's curated model catalog.</p>
      <ul style="color:var(--muted);line-height:1.7;margin:0 0 14px;padding-left:20px;">
        <li><b>Accuracy score</b> — ranges 0–100. Higher is better.</li>
        <li><b>Speed score</b> — ranges 0–100. Higher is faster.</li>
      </ul>
      <p style="color:var(--muted);line-height:1.65;margin:0 0 10px;">These numbers reflect Handy's own curation and editorial judgement, not an independent WER/CER sweep across standard datasets.</p>
      <p style="color:var(--muted);line-height:1.65;margin:0 0 10px;">Use them as a directional filter when comparing families, not as a final procurement metric.</p>
      <p style="color:var(--muted);line-height:1.65;margin:0;">A future version will add live transcription runs, side-by-side samples, and measured latency numbers.</p>
      <div class="footer-note" style="margin-top:16px;">Catalog synced from <a class="model-link" href="https://github.com/cjpais/Handy" target="_blank" rel="noreferrer">cjpais/Handy</a>.</div>
    `;
  }
  document.querySelector('#faq .panel-sub').textContent = t('faqSub');
  document.querySelector('.cta-section .panel-title').textContent = t('ctaTitle');
  document.querySelector('.cta-section .panel-sub').textContent = t('ctaSub');
  document.querySelector('.cta-copy .console-link').textContent = t('openCatalog');
  const topLinks = document.querySelectorAll('.top-links a');
  const footerLinks = document.querySelectorAll('.site-footer-links a');
  const labels = [t('footerLeaderboards'), 'Streaming', 'Multilingual', 'Translation', 'Lightweight', 'Quality', t('footerCatalog'), t('footerSources')];
  topLinks.forEach((a, i) => { if (labels[i]) a.textContent = labels[i]; });
  const footerLabels = [t('footerLeaderboards'), t('footerCatalog'), t('footerSources'), t('footerFAQ')];
  footerLinks.forEach((a, i) => { if (footerLabels[i]) a.textContent = footerLabels[i]; });
  document.querySelector('.console-link[href="#catalog"]').textContent = t('exploreCatalog');
  langToggle.textContent = t('langLabel');
}
function renderMethodology() {
  const btn = document.getElementById('shareBtn');
  if (btn) {
    btn.textContent = t('share');
    btn.onclick = sharePage;
  }
}
function sharePage() {
  const url = window.location.href.split('#')[0];
  const params = new URLSearchParams();
  if (STATE.uiLang !== 'en') params.set('lang', STATE.uiLang);
  if (STATE.globalMetric !== 'overall') params.set('metric', STATE.globalMetric);
  if (STATE.language !== 'all') params.set('language', STATE.language);
  if (STATE.family !== 'all') params.set('family', STATE.family);
  const shareUrl = url + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
  navigator.clipboard.writeText(shareUrl).then(() => {
    const btn = document.getElementById('shareBtn');
    const old = btn.textContent;
    btn.textContent = t('copied');
    setTimeout(() => btn.textContent = old, 1500);
  });
}
function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const lang = params.get('lang');
  if (lang === 'ru' || lang === 'en') STATE.uiLang = lang;
  const metric = params.get('metric');
  if (metric && ['overall','accuracy','speed','languages'].includes(metric)) STATE.globalMetric = metric;
  const language = params.get('language');
  if (language) STATE.language = language;
  const family = params.get('family');
  if (family) STATE.family = family;
  const capability = params.get('capability');
  if (capability) STATE.capability = capability;
  const q = params.get('q');
  if (q !== null) STATE.searchQuery = q;
  const compare = params.get('compare');
  if (compare) STATE.compareIds = compare.split(',').filter(id => id);
}
function render() {
  applyUrlParams();
  updateStaticText();
  const globalModels = globallyFilteredModels();
  renderHeroMetrics(globalModels);
  renderActiveFilters();
  clusterContainer.innerHTML = CLUSTERS.map(cluster => renderClusterSection(cluster, globalModels)).join('');
  renderCatalog(globalModels);
  updateCompare();
  renderMethodology();
  document.querySelectorAll('[data-global-metric]').forEach(btn => btn.classList.toggle('active', btn.dataset.globalMetric === STATE.globalMetric));
  document.querySelectorAll('[data-global-metric]').forEach(btn => { btn.textContent = metricName(btn.dataset.globalMetric); });
  attachScatterHandlers(globalModels);
  document.querySelectorAll('[data-cluster][data-subfilter]').forEach(btn => {
    btn.addEventListener('click', () => {
      STATE.clusterSubfilters[btn.dataset.cluster] = btn.dataset.subfilter;
      render();
      document.getElementById(btn.dataset.cluster)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

applyUrlParams();
document.querySelectorAll('[data-global-metric]').forEach(btn => btn.addEventListener('click', () => { STATE.globalMetric = btn.dataset.globalMetric; updateUrlParams(); render(); }));
languageSelect.addEventListener('change', () => { STATE.language = languageSelect.value; updateUrlParams(); render(); });
familySelect.addEventListener('change', () => { STATE.family = familySelect.value; updateUrlParams(); render(); });
capabilitySelect.addEventListener('change', () => { STATE.capability = capabilitySelect.value; updateUrlParams(); render(); });
searchInput.addEventListener('input', () => { STATE.searchQuery = searchInput.value; updateUrlParams(); render(); });
langToggle.addEventListener('click', () => { STATE.uiLang = STATE.uiLang === 'en' ? 'ru' : 'en'; updateUrlParams(); render(); });

function updateUrlParams() {
  const params = new URLSearchParams();
  if (STATE.uiLang !== 'en') params.set('lang', STATE.uiLang);
  if (STATE.globalMetric !== 'overall') params.set('metric', STATE.globalMetric);
  if (STATE.language !== 'all') params.set('language', STATE.language);
  if (STATE.family !== 'all') params.set('family', STATE.family);
  if (STATE.capability !== 'all') params.set('capability', STATE.capability);
  if (STATE.searchQuery) params.set('q', STATE.searchQuery);
  if (STATE.compareIds.length) params.set('compare', STATE.compareIds.join(','));
  const newUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
  history.replaceState(null, '', newUrl);
}

populateFilters();
render();
