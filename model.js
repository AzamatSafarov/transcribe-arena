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

function hfDownloadUrl(model, filename) {
  return 'https://huggingface.co/' + model.id + '/resolve/main/' + filename;
}

function hfDefaultDownloadUrl(model) {
  const files = model.files || [];
  const preferred = model.default_quant || 'Q8_0';
  const file = files.find(function(f){return f.quant === preferred;}) || files.find(function(f){return String(f.quant || '').includes('Q8');}) || files[0];
  return file ? hfDownloadUrl(model, file.filename) : ('https://huggingface.co/' + model.id);
}

function pickPrimaryFile(model) {
  const files = model.files || [];
  const preferred = model.default_quant || model.primary_quant;
  return (
    files.find(function(f){return f.quant === preferred;})
    || files.find(function(f){return f.quant === 'Q8_0';})
    || files.find(function(f){return String(f.quant || '').includes('Q8');})
    || files[0]
    || null
  );
}

const MODELS = (window.HANDY_MODELS || []).map(function(model) {
  return Object.assign({}, model, {
    primary_file_size_bytes: model.primary_file_size_bytes || (pickPrimaryFile(model) ? pickPrimaryFile(model).size_bytes : null),
    use_cases: Array.isArray(model.use_cases) && model.use_cases.length ? model.use_cases : deriveUseCases(model)
  });
});

const params = new URLSearchParams(location.search);
const slug = params.get('slug');
const model = MODELS.find(function(m){return m.slug === slug;}) || MODELS[0];
const hero = document.getElementById('modelHero');
const compare = document.getElementById('modelCompare');
const useCases = document.getElementById('modelUseCases');
const filesRows = document.getElementById('filesRows');
const peerRows = document.getElementById('peerRows');

document.title = model ? (model.name + ' · Transcribe Arena') : 'Transcribe Arena · Model Profile';

function formatBytes(bytes) {
  if (!bytes) return '—';
  var gb = bytes / (1024 * 1024 * 1024);
  if (gb >= 1) return gb.toFixed(2) + ' GB';
  return Math.round(bytes / (1024 * 1024)) + ' MB';
}

function chips(model) {
  var list = [];
  if (model.capabilities && model.capabilities.streaming) list.push('streaming');
  if (model.capabilities && model.capabilities.translate) list.push('translation');
  if (model.capabilities && model.capabilities.lang_detect) list.push('lang detect');
  if (model.capabilities && model.capabilities.timestamps) list.push('timestamps: ' + model.capabilities.timestamps);
  return list;
}

function overall(model) {
  return Math.round(((model.accuracy_score || 0) * 0.58 + (model.speed_score || 0) * 0.22 + Math.min(model.language_count || 0, 100) * 0.20) * 10) / 10;
}

function useCaseList(model) {
  return model.use_cases || [];
}

var primaryFile = pickPrimaryFile(model);

// Hero section
hero.innerHTML = ''
  + '<div class="eyebrow">Model profile</div>'
  + '<div class="detail-name">' + model.name + '</div>'
  + '<div class="detail-desc">' + (model.description || 'No description available.') + '</div>'
  + '<div class="badge-row">'
  +   '<span class="badge">' + model.family + '</span>'
  +   '<span class="badge">' + model.architecture + '</span>'
  +   '<span class="badge">' + (model.parameters || '—') + '</span>'
  +   '<span class="badge">' + model.language_count + ' languages</span>'
  +   '<span class="badge">' + (model.default_quant || '—') + ' default</span>'
  + '</div>'
  + '<div class="detail-grid">'
  +   '<div class="mini-card"><div class="mini-k">Overall</div><div class="mini-v">' + overall(model) + '</div></div>'
  +   '<div class="mini-card"><div class="mini-k">Accuracy</div><div class="mini-v">' + (model.accuracy_score || 0) + '</div></div>'
  +   '<div class="mini-card"><div class="mini-k">Speed</div><div class="mini-v">' + (model.speed_score || 0) + '</div></div>'
  +   '<div class="mini-card"><div class="mini-k">Primary size</div><div class="mini-v">' + formatBytes(model.primary_file_size_bytes) + '</div></div>'
  + '</div>'
  + '<div style="margin-top:16px;">'
  +   (primaryFile ? '<a class="dl-btn" href="' + hfDownloadUrl(model, primaryFile.filename) + '" download style="margin-right:12px;">Download ' + primaryFile.quant + ' (' + formatBytes(primaryFile.size_bytes || (primaryFile.size_mb || 0) * 1024 * 1024) + ') ↓</a>' : '')
  
  + '</div>'
  + '<div class="footer-note" style="margin-top:14px;">'
  +   '<b>Base model:</b> ' + (model.base_model || '—') + '<br>'
  +   '<b>License:</b> ' + (model.license || '—') + '<br>'
  +   '<b>Languages:</b> ' + (model.languages || []).join(', ')
  + '</div>';

// Compare / Download section
compare.innerHTML = ''
  + '<div class="small-title">Download</div>'
  + '<a class="dl-btn" href="' + hfDefaultDownloadUrl(model) + '" target="_blank" rel="noreferrer" download style="display:inline-block;margin-bottom:10px;">Download ↓ (' + (model.default_quant || 'Q8_0') + ')</a>'
  + '<div class="small-title" style="margin-top:14px;">Capabilities</div>'
  + '<div class="pill-row">' + (chips(model).length ? chips(model).map(function(c){return '<span class="pill">' + c + '</span>';}).join('') : '<span class="pill">basic</span>') + '</div>'
  + '<div class="footer-note" style="margin-top:14px;">'
  +   '<b><a class="model-link" href="index.html?compare=' + encodeURIComponent(model.id) + '">Compare with other models →</a></b>'
  + '</div>';

// Use cases section
useCases.innerHTML = ''
  + '<div class="small-title">Suggested use cases</div>'
  + '<div class="pill-row">' + (useCaseList(model).length ? useCaseList(model).map(function(c){return '<span class="pill">' + c + '</span>';}).join('') : '<span class="pill">General ASR</span>') + '</div>'
  + '<div class="footer-note" style="margin-top:14px;">Recommended rank: ' + (model.recommended_rank != null ? model.recommended_rank : '—') + ' · Recommended: ' + (model.recommended ? 'yes' : 'no') + '</div>';

// Files table with direct download links
filesRows.innerHTML = (model.files || []).map(function(f) {
  return '<tr><td><a class="model-link" href="' + hfDownloadUrl(model, f.filename) + '" target="_blank" rel="noreferrer" download>' + f.filename + '</a></td><td>' + (f.quant || '—') + '</td><td>' + formatBytes(f.size_bytes) + '</td></tr>';
}).join('');

// Peer models
var peers = MODELS.filter(function(m){return m.family === model.family && m.slug !== model.slug;}).sort(function(a,b){return (b.accuracy_score||0)-(a.accuracy_score||0);}).slice(0,12);
if (peers.length === 0) {
  var peerSection = peerRows.closest('section');
  if (peerSection) peerSection.style.display = 'none';
} else {
  peerRows.innerHTML = peers.map(function(p) {
    return '<tr><td><a class="model-link" href="model.html?slug=' + encodeURIComponent(p.slug) + '">' + p.name + '</a></td><td>' + p.language_count + '</td><td>' + (p.accuracy_score||0) + '</td><td>' + (p.speed_score||0) + '</td><td>' + (p.parameters || '—') + '</td></tr>';
  }).join('');
}
