import { GITHUB_OWNER, GITHUB_REPO, GITHUB_PATH, GITHUB_BRANCH, GITHUB_TOKEN } from './config.js';

// ── Layout constants (mirrors src/data/keyLayout.js) ──────────────────────
const UNIT         = 62;
const KEY_SIZE     = 58;
const GAP_HALVES   = 46;
const LEFT_STAGGER  = [20, 10, 0, -13, -7,  5];
const RIGHT_STAGGER = [ 5, -7, -13,  0, 10, 20];
const MAX_POS_STAGGER = 20;
const Y_OFFSET     = 24;
const THUMB_GAP    = 12;
const LEFT_X       = 8;
const RIGHT_X      = 8 + 6 * UNIT + GAP_HALVES;          // 426
const THUMB_BASE_Y = Y_OFFSET + 3 * UNIT + MAX_POS_STAGGER + THUMB_GAP; // 242
const TRACKPAD_R   = 44;
const TRACKPAD_CX  = RIGHT_X + 6 * UNIT + 8 + TRACKPAD_R; // 850
const TRACKPAD_CY  = Y_OFFSET + Math.round(1.5 * UNIT + KEY_SIZE / 2); // 146
const CVS_W        = TRACKPAD_CX + TRACKPAD_R + 6;         // 900
const CVS_H        = THUMB_BASE_Y + 22 + KEY_SIZE + 24;    // 346

// ── Label map (mirrors src/utils/zmk.js) ──────────────────────────────────
const LABEL_MAP = {
  SPACE:'Spc', RET:'↵', TAB:'Tab', BSPC:'⌫', DEL:'Del',
  ESC:'Esc', LCTRL:'LCtl', RCTRL:'RCtl', LSHFT:'LSft', RSHFT:'RSft',
  LALT:'LAlt', RALT:'RAlt', LGUI:'LGUI', RGUI:'RGUI',
  LANG1:'Lng1', LANG2:'Lng2',
  LEFT:'←', RIGHT:'→', UP:'↑', DOWN:'↓',
  HOME:'Home', END:'End', PG_UP:'PgUp', PG_DN:'PgDn',
  GRAVE:'`', MINUS:'-', EQUAL:'=', LBKT:'[', RBKT:']',
  BSLH:'\\', SEMI:';', SQT:"'", COMMA:',', DOT:'.', FSLH:'/',
  LPAR:'(', RPAR:')', LBRC:'{', RBRC:'}',
  PIPE:'|', UNDER:'_', PLUS:'+', PSCRN:'PScr', QMARK:'?',
  N0:'0', N1:'1', N2:'2', N3:'3', N4:'4',
  N5:'5', N6:'6', N7:'7', N8:'8', N9:'9',
  EXCL:'!', AT:'@', HASH:'#', DLLR:'$', PRCNT:'%', CARET:'^',
  AMPS:'&', ASTERISK:'*', TILDE:'~',
  KP_N0:'0', KP_N1:'1', KP_N2:'2', KP_N3:'3', KP_N4:'4',
  KP_N5:'5', KP_N6:'6', KP_N7:'7', KP_N8:'8', KP_N9:'9',
  KP_MULTIPLY:'KP*', KP_DIVIDE:'KP/', KP_PLUS:'KP+', KP_MINUS:'KP-',
  KP_DOT:'KP.', KP_EQUAL:'KP=',
  C_VOL_DN:'Vol-', C_VOL_UP:'Vol+', C_MUTE:'Mute',
  C_PP:'Play', C_PREV:'Prev', C_NEXT:'Next',
  'LC(C)':'Copy', 'LC(V)':'Paste', 'LC(X)':'Cut', 'LC(Z)':'Undo',
  'LS(N1)':'!',  'LS(N2)':'"',  'LS(N3)':'#',  'LS(N4)':'$',
  'LS(N5)':'%',  'LS(N6)':'&',  'LS(N7)':"'",  'LS(N8)':'(',
  'LS(N9)':')',  'LS(N0)':'~',
  'LS(MINUS)':'=', 'LS(EQUAL)':'+', 'LS(LBKT)':'{', 'LS(RBKT)':'}',
  'LS(BSLH)':'|', 'LS(SEMI)':':', 'LS(SQT)':'*',
  'LS(COMMA)':'<', 'LS(DOT)':'>', 'LS(FSLH)':'?', 'LS(GRAVE)':'~',
};

const LAYER_NAMES = ['BASE', 'NAV', 'SYM', 'ADJ'];
const layerName   = n => LAYER_NAMES[parseInt(n)] ?? `L${n}`;
const MOD_SHORT   = {
  LGUI:'GUI', LALT:'Alt', LSHFT:'Sft', LCTRL:'Ctl',
  RGUI:'GUI', RALT:'Alt', RSHFT:'Sft', RCTRL:'Ctl',
};

function bindingLabel(b) {
  if (!b)                    return '?';
  if (b === '&trans')        return '▽';
  if (b === '&none')         return '✕';
  if (b === '&studio_unlock') return 'Studio';
  if (b === '&caps_word')    return 'CAPS WD';

  let m;
  if ((m = b.match(/^&mkp (\S+)$/)))         return m[1];
  if ((m = b.match(/^&kp (.+)$/)))           return LABEL_MAP[m[1]] ?? m[1];
  if ((m = b.match(/^&mo (\d+)$/)))          return `[${layerName(m[1])}]`;
  if ((m = b.match(/^&to (\d+)$/)))          return `→${layerName(m[1])}`;
  if ((m = b.match(/^&lt (\d+) (.+)$/))) {
    const tap = LABEL_MAP[m[2]] ?? m[2];
    return `${tap}/[${layerName(m[1])}]`;
  }
  if ((m = b.match(/^&mt (\S+) (\S+)$/))) {
    const tap = LABEL_MAP[m[2]] ?? m[2];
    return `${tap}/${MOD_SHORT[m[1]] ?? m[1]}`;
  }
  if ((m = b.match(/^&sk (.+)$/)))           return `sk:${MOD_SHORT[m[1]] ?? m[1]}`;
  if ((m = b.match(/^&td(\d+)$/)))           return `TD${m[1]}`;
  if (b === '&bt BT_CLR')                    return 'BT CLR';
  if (b === '&bt BT_CLR_ALL')                return 'BT ALL';
  if (b === '&bt BT_NXT')                    return 'BT NXT';
  if (b === '&bt BT_PRV')                    return 'BT PRV';
  if ((m = b.match(/^&bt BT_SEL (\d+)$/)))  return `BT ${m[1]}`;
  return b.replace('&', '').slice(0, 6);
}

function keyColors(b) {
  if (!b || b === '&trans')
    return { bg:'#F1F5F9', fg:'#94A3B8', border:'#E2E8F0' };
  if (b === '&none')
    return { bg:'#FEF2F2', fg:'#DC2626', border:'#FECACA' };
  if (b === '&studio_unlock')
    return { bg:'#FAF5FF', fg:'#9333EA', border:'#E9D5FF' };
  if (b === '&caps_word')
    return { bg:'#ECFDF5', fg:'#059669', border:'#6EE7B7' };
  if (/^&mkp /.test(b))
    return { bg:'#ECFDF5', fg:'#059669', border:'#A7F3D0' };
  if (/^&(mo|lt|to)\s/.test(b))
    return { bg:'#EDE9FE', fg:'#7C3AED', border:'#C4B5FD' };
  if (/^&mt /.test(b))
    return { bg:'#FFFBEB', fg:'#B45309', border:'#FCD34D' };
  if (/^&sk /.test(b))
    return { bg:'#FFF7ED', fg:'#EA580C', border:'#FED7AA' };
  if (/^&td\d+$/.test(b))
    return { bg:'#FAF5FF', fg:'#9333EA', border:'#E9D5FF' };
  if (/^&kp (L|R)?(CTRL|SHFT|ALT|GUI)$/.test(b))
    return { bg:'#FFFBEB', fg:'#B45309', border:'#FDE68A' };
  if (/^&kp (SPACE|RET|TAB|BSPC|ESC|DEL|LANG1|LANG2)$/.test(b))
    return { bg:'#ECFDF5', fg:'#059669', border:'#A7F3D0' };
  if (/^&kp C_/.test(b))
    return { bg:'#EFF6FF', fg:'#2563EB', border:'#BFDBFE' };
  if (/^&bt /.test(b))
    return { bg:'#EFF6FF', fg:'#1D4ED8', border:'#93C5FD' };
  return { bg:'#F8FAFC', fg:'#334155', border:'#CBD5E1' };
}

// ── Keymap parser (mirrors src/utils/parseKeymap.js) ──────────────────────
const FLAT_TO_INTERNAL = (() => {
  const m = new Array(42);
  for (let i = 0; i < 6; i++) m[i]    = i;
  for (let i = 0; i < 6; i++) m[6+i]  = 21+i;
  for (let i = 0; i < 6; i++) m[12+i] = 6+i;
  for (let i = 0; i < 6; i++) m[18+i] = 27+i;
  for (let i = 0; i < 6; i++) m[24+i] = 12+i;
  for (let i = 0; i < 6; i++) m[30+i] = 33+i;
  for (let i = 0; i < 3; i++) m[36+i] = 18+i;
  for (let i = 0; i < 3; i++) m[39+i] = 39+i;
  return m;
})();

const DISPLAY_NAME_TO_KEY = {
  BASE:'BASE', DEFAULT:'BASE', QWERTY:'BASE', COLEMAK:'BASE',
  NAV:'NAV', NAVIGATION:'NAV', NUMBER:'NAV', NUM:'NAV', NUMPAD:'NAV',
  SYM:'SYM', SYMBOL:'SYM', SYMBOLS:'SYM', RAISE:'SYM',
  ADJ:'ADJ', ADJUST:'ADJ', FUNCTION:'ADJ', FN:'ADJ', LOWER:'ADJ',
};

function parseBindingTokens(raw) {
  const tokens = raw.split(/\s+/).filter(Boolean);
  const result = [];
  let cur = null;
  for (const t of tokens) {
    if (t.startsWith('&')) { if (cur !== null) result.push(cur); cur = t; }
    else if (cur !== null) cur += ' ' + t;
  }
  if (cur !== null) result.push(cur);
  return result;
}

function parseZMKKeymap(text) {
  const layers = {};
  const dnRe = /display-name\s*=\s*"([^"]*)"/g;
  let m, idx = 0;
  while ((m = dnRe.exec(text)) !== null) {
    const key = DISPLAY_NAME_TO_KEY[m[1].trim().toUpperCase()] ?? LAYER_NAMES[idx] ?? null;
    if (!key) { idx++; continue; }
    const after = text.slice(m.index + m[0].length);
    const bm = after.match(/\bbindings\s*=\s*<([\s\S]*?)>/);
    if (!bm) { idx++; continue; }
    const flat = parseBindingTokens(bm[1]);
    if (!flat.length) { idx++; continue; }
    const b = new Array(42).fill('&trans');
    flat.slice(0, 42).forEach((binding, i) => {
      if (FLAT_TO_INTERNAL[i] !== undefined) b[FLAT_TO_INTERNAL[i]] = binding;
    });
    layers[key] = b;
    idx++;
  }
  return layers;
}

// ── Layout builder ─────────────────────────────────────────────────────────
function buildLayout() {
  const keys = [];
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 6; col++)
      keys.push({ id: row*6+col, x: LEFT_X+col*UNIT, y: Y_OFFSET+row*UNIT+LEFT_STAGGER[col] });
  const ltx = LEFT_X + 2*UNIT - 10;
  keys.push({ id:18, x:ltx,        y:THUMB_BASE_Y+10 });
  keys.push({ id:19, x:ltx+UNIT,   y:THUMB_BASE_Y+22 });
  keys.push({ id:20, x:ltx+2*UNIT, y:THUMB_BASE_Y+10 });
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 6; col++)
      keys.push({ id:21+row*6+col, x:RIGHT_X+col*UNIT, y:Y_OFFSET+row*UNIT+RIGHT_STAGGER[col] });
  const rtx = RIGHT_X + UNIT - 10;
  keys.push({ id:39, x:rtx,        y:THUMB_BASE_Y+10 });
  keys.push({ id:40, x:rtx+UNIT,   y:THUMB_BASE_Y+22 });
  keys.push({ id:41, x:rtx+2*UNIT, y:THUMB_BASE_Y+10 });
  return keys;
}

const LAYOUT = buildLayout();
const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function splitLabel(label) {
  const sl = label.indexOf('/');
  if (sl > 0 && sl < label.length - 1) return [label.slice(0, sl), label.slice(sl + 1)];
  return [label];
}

// baseY = vertical center of the key; y in SVG text is the baseline.
// We shift +4 so the cap-height sits visually centered in the key cell.
function appendKeyText(svg, cx, baseY, lines, fg) {
  if (lines.length === 1) {
    const len = lines[0].length;
    const fs = len <= 2 ? 13 : len <= 4 ? 12 : len <= 6 ? 10 : 9;
    const t = svgEl('text', {
      x: cx, y: baseY + 4,
      'text-anchor': 'middle', 'font-size': fs,
      fill: fg, 'font-family': 'system-ui,sans-serif',
    });
    t.textContent = lines[0];
    svg.appendChild(t);
  } else {
    lines.forEach((line, i) => {
      const fs = line.length <= 5 ? 10 : 9;
      const t = svgEl('text', {
        x: cx, y: baseY + (i - 0.5) * 12 + 4,
        'text-anchor': 'middle', 'font-size': fs,
        fill: fg, 'font-family': 'system-ui,sans-serif',
      });
      t.textContent = line;
      svg.appendChild(t);
    });
  }
}

function renderKeyboard(bindings) {
  const svg = document.getElementById('keyboard-svg');
  svg.setAttribute('viewBox', `0 0 ${CVS_W} ${CVS_H}`);
  while (svg.firstChild) svg.removeChild(svg.firstChild);

  // SVG background
  svg.appendChild(svgEl('rect', { x:0, y:0, width:CVS_W, height:CVS_H, fill:'#F8FAFC' }));

  for (const key of LAYOUT) {
    const binding = bindings[key.id] ?? '&trans';
    const label   = bindingLabel(binding);
    const { bg, fg, border } = keyColors(binding);
    const { x, y } = key;

    svg.appendChild(svgEl('rect', {
      x, y, width:KEY_SIZE, height:KEY_SIZE,
      rx:7, fill:bg, stroke:border, 'stroke-width':1.5,
    }));
    appendKeyText(svg, x + KEY_SIZE / 2, y + KEY_SIZE / 2, splitLabel(label), fg);
  }

  // Trackpad
  svg.appendChild(svgEl('circle', {
    cx:TRACKPAD_CX, cy:TRACKPAD_CY, r:TRACKPAD_R,
    fill:'#F1F5F9', stroke:'#CBD5E1', 'stroke-width':2,
  }));
  const tp = svgEl('text', {
    x:TRACKPAD_CX, y:TRACKPAD_CY,
    'text-anchor':'middle', 'dominant-baseline':'middle',
    'font-size':9, fill:'#94A3B8', 'font-family':'system-ui,sans-serif',
  });
  tp.textContent = 'Trackpad';
  svg.appendChild(tp);
}

// ── GitHub fetch ───────────────────────────────────────────────────────────
async function loadKeymap() {
  setLoading(true);
  try {
    const url = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${GITHUB_PATH}?ref=${GITHUB_BRANCH}`;
    const headers = { Accept: 'application/vnd.github.v3+json' };
    if (GITHUB_TOKEN) headers['Authorization'] = `token ${GITHUB_TOKEN}`;

    const res = await fetch(url, { headers, cache: 'no-store' });
    if (!res.ok) {
      const msg = res.status === 404
        ? 'ファイルが見つかりません。config.js の owner/repo/path を確認してください。'
        : `GitHub API エラー ${res.status}: ${res.statusText}`;
      throw new Error(msg);
    }
    const data = await res.json();
    const text = atob(data.content.replace(/\n/g, ''));
    layers = parseZMKKeymap(text);

    const now = new Date().toLocaleString('ja-JP', { dateStyle:'short', timeStyle:'short' });
    setStatus(`取得完了: ${now}`, 'ok');
    renderForLayer(activeLayer);
  } catch (err) {
    setStatus(`エラー: ${err.message}`, 'err');
    showToast(err.message);
  } finally {
    setLoading(false);
  }
}

// ── UI helpers ─────────────────────────────────────────────────────────────
let layers      = {};
let activeLayer = 'BASE';

function renderForLayer(name) {
  activeLayer = name;
  const bindings = layers[name] ?? new Array(42).fill('&trans');
  renderKeyboard(bindings);
  // Update tab styles
  document.querySelectorAll('.layer-tab').forEach(btn => {
    const active = btn.dataset.layer === name;
    btn.className = active
      ? 'layer-tab px-5 py-2 rounded-xl font-semibold text-sm bg-blue-600 text-white shadow-sm transition-all'
      : 'layer-tab px-5 py-2 rounded-xl font-medium text-sm bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 transition-all';
  });
}

function setLoading(on) {
  document.getElementById('loading-overlay').classList.toggle('hidden', !on);
}

function setStatus(text, type) {
  const el = document.getElementById('status-bar');
  el.textContent = text;
  el.className = {
    ok:  'px-4 py-2 text-sm border-b bg-emerald-50  border-emerald-100 text-emerald-700',
    err: 'px-4 py-2 text-sm border-b bg-red-50      border-red-100     text-red-600',
    def: 'px-4 py-2 text-sm border-b bg-blue-50     border-blue-100    text-blue-600',
  }[type] ?? 'px-4 py-2 text-sm border-b bg-blue-50 border-blue-100 text-blue-600';
}

function showToast(msg) {
  const toast = document.getElementById('error-toast');
  document.getElementById('error-msg').textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 6000);
}

// ── Boot ───────────────────────────────────────────────────────────────────
document.querySelectorAll('.layer-tab').forEach(btn =>
  btn.addEventListener('click', () => renderForLayer(btn.dataset.layer))
);
document.getElementById('refresh-btn').addEventListener('click', loadKeymap);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () =>
    navigator.serviceWorker.register('./service-worker.js')
      .catch(e => console.warn('SW:', e))
  );
}

setStatus('キーマップを取得中...', 'def');
renderForLayer('BASE');
loadKeymap();
