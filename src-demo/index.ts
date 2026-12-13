import '@carbon/web-components/es/components/ui-shell/index.js';
import '@carbon/web-components/es/components/toggle/index.js';
import '@carbon/web-components/es/components/file-uploader/index.js';
import '@carbon/web-components/es/components/notification/index.js';
import '@carbon/web-components/es/components/data-table/index.js';
import '@carbon/web-components/es/components/checkbox/index.js';
import 'vue-codemirror6/wc-auto';

import './index.scss';

import { carbonVariables } from '@c60/codemirror-theme';
import { json as jsonLanguage } from '@codemirror/lang-json';

import type { Layer } from '@/types/Layer';
import type { SymbolArtData } from '@/types/SymbolArtData';

import { SymbolArt } from '@/index';
import { Sound } from '@/types/Sound';

/** Size of the symbol thumbnails in the layer table. */
const SYMBOL_ICON_SIZE = 64;
/** Symbols with an ID below this value are monochrome and tinted with the layer color. */
const MONOTONE_SYMBOL_LIMIT = 720;
/** Assets are served from `public/` next to the demo page (works in the docs iframe too). */
const ASSET_BASE = './';

const sar = new SymbolArt();

/** Look up an element that must exist in index.html. */
function $(selector: string): HTMLElement {
  const element = document.querySelector<HTMLElement>(selector);
  if (!element) throw new Error(`Element not found: ${selector}`);
  return element;
}

// ---- File handling ----------------------------------------------------------

$('#sarFile').addEventListener('cds-file-uploader-button-changed', event => {
  const file = (event as CustomEvent<{ addedFiles: File[] }>).detail.addedFiles.at(0);
  if (file) void loadFile(file);
});

/** Notification kinds used by the status callout. */
type StatusKind = 'info' | 'success' | 'error';

/** Show a message in the status callout. */
function showStatus(kind: StatusKind, title: string, subtitle = ''): void {
  const status = $('#status') as HTMLElement & { kind: string; title: string; subtitle: string };
  status.kind = kind;
  status.title = title;
  status.subtitle = subtitle;
  status.hidden = false;
}

/** Read and parse a *.sar file, then render it. */
async function loadFile(file: File): Promise<void> {
  showStatus('info', 'Loading', file.name);

  try {
    sar.data = await file.arrayBuffer();
    const json = sar.json;
    render(json);
    showStatus('success', 'Loaded', file.name);
  } catch (error) {
    console.error(error);
    $('#result').hidden = true;
    $('#raw').hidden = true;
    showStatus('error', 'Failed to parse', error instanceof Error ? error.message : String(error));
  }
  notifyResize();
}

// ---- Rendering --------------------------------------------------------------
// Objects (language, extensions) cannot be passed as attributes: set them as properties.
const output = $('#output') as HTMLElementTagNameMap['code-mirror'];
output.basic = true;
output.readonly = true;
output.language = jsonLanguage();
// Follows the `--cds-*` variables, so it switches with the Carbon theme.
output.extensions = [carbonVariables];

/** Render parsed Symbol Art data. */
function render(json: SymbolArtData): void {
  $('#authorId').textContent = String(json.authorId);
  $('#name').textContent = json.name;
  $('#size').textContent = `${String(json.size.width)} × ${String(json.size.height)}`;
  $('#layerCount').textContent = `${String(json.layers.length)} layers`;

  const soundName = Object.entries(Sound).find(([, id]) => id === json.sound)?.[0];
  $('#soundName').textContent = soundName ?? `Unknown (${String(json.sound)})`;
  const sound = $('#sound') as HTMLAudioElement;
  const hasSound = soundName !== undefined && soundName !== 'None';
  sound.hidden = !hasSound;
  if (hasSound) {
    sound.src = `${ASSET_BASE}sounds/${String(json.sound)}.flac`;
  } else {
    sound.removeAttribute('src');
  }

  const fragment = document.createDocumentFragment();
  for (const [index, layer] of json.layers.entries()) {
    fragment.append(createLayerRow(index, layer));
  }
  $('#layers > cds-table-body').replaceChildren(fragment);

  output.value = JSON.stringify(json, undefined, 2);
  $('#result').hidden = false;
  $('#raw').hidden = false;
}

/** Create a `cds-table-cell` containing the given content. */
function createCell(...content: (Node | string)[]): HTMLElement {
  const cell = document.createElement('cds-table-cell');
  cell.append(...content);
  return cell;
}

/** Create a `cds-table-row` for a layer. */
function createLayerRow(index: number, layer: Layer): HTMLElement {
  const symbolId = layer.symbol - 1;
  const rgba = toRgba(layer);

  const canvas = document.createElement('canvas');
  canvas.width = SYMBOL_ICON_SIZE;
  canvas.height = SYMBOL_ICON_SIZE;
  canvas.className = 'symbol-thumb';
  canvas.title = `Symbol #${String(symbolId)}`;
  void drawSymbol(
    canvas,
    `${ASSET_BASE}symbols/${String(symbolId)}.webp`,
    symbolId < MONOTONE_SYMBOL_LIMIT ? rgba : undefined
  ).catch((error: unknown) => {
    console.warn(error);
  });

  const swatch = document.createElement('span');
  swatch.className = 'color-swatch';
  swatch.style.backgroundColor = rgba;
  const hex = document.createElement('code');
  hex.textContent = toHexColor(layer);
  const colorCell = createCell(swatch, ' ', hex);
  colorCell.title = rgba;

  const visibility = document.createElement('cds-checkbox') as HTMLElement & {
    checked: boolean;
    readonly: boolean;
    hideLabel: boolean;
    labelText: string;
  };
  visibility.checked = layer.isVisible;
  visibility.readonly = true;
  visibility.hideLabel = true;
  visibility.labelText = `Layer ${String(index)} visible`;

  const { topLeft, topRight, bottomLeft, bottomRight } = layer.position;
  const position = createCell(
    (
      [
        ['TL', topLeft],
        ['TR', topRight],
        ['BL', bottomLeft],
        ['BR', bottomRight]
      ] as const
    )
      .map(([label, { x, y }]) => `${label} (${String(x)}, ${String(y)})`)
      .join('\n')
  );
  position.className = 'position';

  const row = document.createElement('cds-table-row');
  row.append(
    createCell(String(index)),
    createCell(canvas),
    colorCell,
    createCell(visibility),
    position
  );
  return row;
}

/** Convert layer color channels to a CSS rgba() string. */
function toRgba(layer: Layer): string {
  const channels = [layer.r, layer.g, layer.b].map(channel => String(channel * 4));
  return `rgba(${channels.join(', ')}, ${(layer.a / 7).toFixed(2)})`;
}

/** Convert layer color channels to a 6-digit hex color. */
function toHexColor(layer: Layer): string {
  return `#${[layer.r, layer.g, layer.b]
    .map(channel =>
      Math.min(channel * 4, 255)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`;
}

/** Decoded symbol images, shared between layers using the same symbol. */
const imageCache: Map<string, Promise<HTMLImageElement>> = new Map();

/** Load a symbol image (cached). */
function loadImage(source: string): Promise<HTMLImageElement> {
  let promise = imageCache.get(source);
  if (!promise) {
    promise = new Promise((resolve, reject) => {
      const img = new Image();
      img.addEventListener('load', () => {
        resolve(img);
      });
      img.addEventListener('error', () => {
        imageCache.delete(source);
        reject(new Error(`Failed to load symbol image: ${source}`));
      });
      img.src = source;
    });
    imageCache.set(source, promise);
  }
  return promise;
}

/**
 * Draw a symbol to a canvas.
 * @param canvas - Target canvas
 * @param source - Symbol image URL
 * @param tint - Color for monochrome symbols; omit to draw the image as is.
 */
async function drawSymbol(canvas: HTMLCanvasElement, source: string, tint?: string): Promise<void> {
  const img = await loadImage(source);
  const context = canvas.getContext('2d');
  if (!context) return;

  context.clearRect(0, 0, canvas.width, canvas.height);
  if (tint === undefined) {
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    return;
  }
  context.fillStyle = tint;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.globalCompositeOperation = 'destination-in';
  context.drawImage(img, 0, 0, canvas.width, canvas.height);
  context.globalCompositeOperation = 'source-over';
}

// ---- Theme ------------------------------------------------------------------

const THEME_STORAGE_KEY = 'symbol-art-parser:dark';
const themeToggle = $('#theme-toggle') as HTMLElement & { toggled: boolean };

/** Switch the Carbon theme (white / g100). */
function applyTheme(dark: boolean): void {
  document.documentElement.dataset.carbonTheme = dark ? 'g100' : 'white';
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  themeToggle.toggled = dark;
}

const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
applyTheme(
  storedTheme === null
    ? globalThis.matchMedia('(prefers-color-scheme: dark)').matches
    : storedTheme === 'true'
);

themeToggle.addEventListener('cds-toggle-changed', event => {
  const { checked } = (event as CustomEvent<{ checked: boolean }>).detail;
  localStorage.setItem(THEME_STORAGE_KEY, String(checked));
  applyTheme(checked);
});

// ---- Embedding (documentation site iframe) ----------------------------------

const isEmbedded = globalThis.self !== globalThis.top;

/** Tell the parent page the content height so it can fit the iframe. */
function notifyResize(): void {
  if (!isEmbedded) return;
  globalThis.parent.postMessage(
    { type: 'resize-iframe', height: String(document.documentElement.scrollHeight) },
    globalThis.location.origin
  );
}

if (isEmbedded) {
  globalThis.addEventListener('message', (event: MessageEvent<unknown>) => {
    if (event.origin !== globalThis.location.origin) return;
    const data = event.data as { type?: string; dark?: boolean } | null;
    if (data?.type === 'set-theme' && typeof data.dark === 'boolean') {
      applyTheme(data.dark);
    }
  });
  new ResizeObserver(notifyResize).observe(document.body);
}
