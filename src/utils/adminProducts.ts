// src/utils/adminProducts.ts
// Pure helpers, validation, draft persistence (localStorage + IndexedDB), and image processing
// for the product admin UI.

import type {
  ProductCategory,
  ProductLocalization,
  ProductSpec,
  ProductStatus,
  RawProduct,
} from '../data/products';

export const DRAFT_STORAGE_KEY = 'mkfix_admin_products_draft_v1';
const UPLOAD_DB_NAME = 'mkfix_admin_uploads_v1';
const UPLOAD_STORE_NAME = 'pending_images';

export interface PendingImageUpload {
  path: string; // Public-style path e.g. "/img/products/230/photo.jpg"
  fileName: string;
  mimeType: string;
  base64: string; // Raw base64 (without data: prefix) ready for GitHub Git Blob API
  previewDataUrl: string;
  sizeBytes: number;
  createdAt: number;
}

export const CATEGORY_OPTIONS: { value: ProductCategory; label: string }[] = [
  { value: 'kontroller', label: 'Handkontroller' },
  { value: 'reservdelar', label: 'Reservdelar & Tjänster' },
  { value: 'konsoler', label: 'Konsoler' },
  { value: 'tillbehor', label: 'Tillbehör' },
];

export const STATUS_OPTIONS: { value: ProductStatus; label: string }[] = [
  { value: 'in_stock', label: 'I lager' },
  { value: 'few_left', label: 'Fåtal kvar' },
  { value: 'made_to_order', label: 'Beställningsvara' },
  { value: 'sold_out', label: 'Slutsåld' },
];

export const BADGE_PRESETS: string[] = [
  '🧲 TMR Elektromagnetisk',
  '⚡ Retro med Hall Effect',
  '🎮 Nyinkommen',
  '🛠️ Byte & Montering',
  '🕹️ Spakhattar',
];

export const CONDITION_PRESETS: string[] = [
  'Professionellt renoverad & TMR-uppgraderad',
  'Professionellt renoverad & Hall Effect-uppgraderad',
  'Fabriksnya komponenter',
  'Fabriksnya delar + Professionell montering',
];

export const WARRANTY_PRESETS: string[] = [
  '6 månaders full funktionsgaranti från mkFix',
  'Passformsgaranti från mkFix',
  'Funktionsgaranti från mkFix',
];

export const SPEC_TEMPLATES: Record<string, ProductSpec[]> = {
  ps5: [
    { label: 'Plattform', value: 'PlayStation 5, PC, Mac, iOS, Android' },
    { label: 'Sensor-teknik', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
    { label: 'Modell', value: 'Sony DualSense CFI-ZCT1W' },
    { label: 'Färg', value: '' },
    { label: 'Anslutning', value: 'USB-C & Bluetooth' },
    { label: 'Skick', value: 'Renoverad & TMR-uppgraderad' },
  ],
  xboxSeries: [
    { label: 'Plattform', value: 'Xbox Series X/S, Xbox One, Windows PC, Android, iOS' },
    { label: 'Sensor-teknik', value: 'TMR (Tunneling Magnetoresistive)' },
    { label: 'Modell', value: 'Microsoft Model 1914' },
    { label: 'Färg', value: '' },
    { label: 'Anslutning', value: 'USB-C, Bluetooth & Xbox Wireless' },
    { label: 'Skick', value: 'Mycket fint skick / Nyuppgraderad med TMR' },
  ],
  xbox360: [
    { label: 'Plattform', value: 'Xbox 360, PC (kräver trådlös USB-adapter)' },
    { label: 'Sensor-teknik', value: 'Hall Effect' },
    { label: 'Modell', value: 'Microsoft Xbox 360 Wireless' },
    { label: 'Färg', value: '' },
    { label: 'Kalibrerad', value: '✅ Ja' },
    { label: 'Skick', value: 'Renoverad originalkontroll / Hall Effect-uppgraderad' },
  ],
  part: [
    { label: 'Antal', value: '2 st (1 par)' },
    { label: 'Sensorteknik', value: '' },
    { label: 'Kompatibilitet', value: '' },
    { label: 'Installation', value: '' },
  ],
};

export function slugifyProductTitle(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[åä]/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/[éèê]/g, 'e')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function suggestImageFolder(product: Pick<RawProduct, 'slug' | 'title' | 'category'>): string {
  const numMatch = product.title.match(/#(\d+)/) ?? product.slug.match(/(\d{2,4})$/);
  if (numMatch) {
    return `/img/products/${numMatch[1]}`;
  }
  if (product.category === 'reservdelar') {
    const clean = slugifyProductTitle(product.slug || product.title || 'part');
    return `/img/products/parts/${clean}`;
  }
  const clean = slugifyProductTitle(product.slug || product.title || 'new-product');
  return `/img/products/${clean}`;
}

export function createBlankProduct(): RawProduct {
  return {
    slug: '',
    title: '',
    price: 599,
    category: 'kontroller',
    status: 'in_stock',
    badge: '🧲 TMR Elektromagnetisk',
    condition: 'Professionellt renoverad & TMR-uppgraderad',
    warranty: '6 månaders full funktionsgaranti från mkFix',
    shortDescription: '',
    description: [''],
    features: [''],
    specs: [{ label: 'Plattform', value: '' }],
    images: [],
  };
}

export function cloneProductWithUniqueSlug(
  source: RawProduct,
  existing: RawProduct[]
): RawProduct {
  const cloned: RawProduct = JSON.parse(JSON.stringify(source));
  const used = new Set(existing.map((p) => p.slug));
  const baseSlug = `${source.slug}-kopia`;
  let candidate = baseSlug;
  let counter = 2;
  while (used.has(candidate)) {
    candidate = `${baseSlug}-${counter++}`;
  }
  cloned.slug = candidate;
  cloned.title = `${source.title} (Kopia)`;
  if (cloned.i18n?.en?.title) {
    cloned.i18n.en.title = `${cloned.i18n.en.title} (Copy)`;
  }
  return cloned;
}

function cleanLocalization(en?: ProductLocalization): ProductLocalization | undefined {
  if (!en) return undefined;
  const cleaned: ProductLocalization = {};
  if (en.title?.trim()) cleaned.title = en.title.trim();
  if (en.badge?.trim()) cleaned.badge = en.badge.trim();
  if (en.condition?.trim()) cleaned.condition = en.condition.trim();
  if (en.warranty?.trim()) cleaned.warranty = en.warranty.trim();
  if (en.shortDescription?.trim()) cleaned.shortDescription = en.shortDescription.trim();

  const desc = (en.description ?? []).map((s) => s.trim()).filter(Boolean);
  if (desc.length > 0) cleaned.description = desc;

  const feats = (en.features ?? []).map((s) => s.trim()).filter(Boolean);
  if (feats.length > 0) cleaned.features = feats;

  const specs = (en.specs ?? [])
    .map((s) => ({ label: s.label.trim(), value: s.value.trim() }))
    .filter((s) => s.label || s.value);
  if (specs.length > 0) cleaned.specs = specs;

  return Object.keys(cleaned).length > 0 ? cleaned : undefined;
}

export function cleanProductForSave(product: RawProduct): RawProduct {
  const cleaned: RawProduct = {
    slug: product.slug.trim(),
    title: product.title.trim(),
    price: Number(product.price),
    category: product.category,
    status: product.status,
    condition: product.condition.trim(),
    warranty: product.warranty.trim(),
    shortDescription: product.shortDescription.trim(),
    description: product.description.map((s) => s.trim()).filter(Boolean),
    features: product.features.map((s) => s.trim()).filter(Boolean),
    specs: product.specs
      .map((s) => ({ label: s.label.trim(), value: s.value.trim() }))
      .filter((s) => s.label || s.value),
    images: product.images.map((s) => s.trim()).filter(Boolean),
  };

  if (
    product.originalPrice !== undefined &&
    product.originalPrice !== null &&
    !Number.isNaN(Number(product.originalPrice)) &&
    Number(product.originalPrice) > 0
  ) {
    cleaned.originalPrice = Number(product.originalPrice);
  }

  if (product.badge?.trim()) {
    cleaned.badge = product.badge.trim();
  }

  const en = cleanLocalization(product.i18n?.en);
  if (en) {
    cleaned.i18n = { en };
  }

  if (product.archived) {
    cleaned.archived = true;
  }

  return cleaned;
}

export function validateProduct(
  product: RawProduct,
  existing: RawProduct[],
  originalSlug?: string | null
): string[] {
  const errors: string[] = [];
  const slug = product.slug.trim();

  if (!slug) {
    errors.push('Slug är obligatorisk.');
  } else if (!/^[a-zA-Z0-9-]+$/.test(slug)) {
    errors.push('Slug får endast innehålla bokstäver (a–z, A–Z), siffror och bindestreck (-).');
  } else {
    const duplicate = existing.some(
      (p) => p.slug === slug && p.slug !== originalSlug
    );
    if (duplicate) {
      errors.push(`Slug "${slug}" används redan av en annan produkt.`);
    }
  }

  if (!product.title.trim()) errors.push('Produktnamn (titel) är obligatoriskt.');
  if (!Number.isFinite(Number(product.price)) || Number(product.price) <= 0) {
    errors.push('Pris måste vara ett positivt tal.');
  }
  if (
    product.originalPrice !== undefined &&
    product.originalPrice !== null &&
    String(product.originalPrice).trim() !== '' &&
    (!Number.isFinite(Number(product.originalPrice)) || Number(product.originalPrice) <= 0)
  ) {
    errors.push('Ordinarie pris måste vara ett positivt tal eller lämnas tomt.');
  }
  if (!product.condition.trim()) errors.push('Skick (condition) är obligatoriskt.');
  if (!product.warranty.trim()) errors.push('Garanti (warranty) är obligatoriskt.');
  if (!product.shortDescription.trim()) errors.push('Kort beskrivning är obligatorisk.');
  if (product.description.map((s) => s.trim()).filter(Boolean).length === 0) {
    errors.push('Lägg till minst ett beskrivningsstycke.');
  }
  if (product.features.map((s) => s.trim()).filter(Boolean).length === 0) {
    errors.push('Lägg till minst en punkt under egenskaper (features).');
  }

  return errors;
}

export function getEnTranslationStatus(
  product: RawProduct
): 'complete' | 'partial' | 'missing' {
  const en = product.i18n?.en;
  if (!en) return 'missing';
  const hasCore = Boolean(en.title?.trim() && en.shortDescription?.trim());
  const hasArrays = Boolean(
    (en.description?.length ?? 0) > 0 &&
      (en.features?.length ?? 0) > 0 &&
      (en.specs?.length ?? 0) > 0
  );
  if (hasCore && hasArrays) return 'complete';
  const hasAny = Boolean(
    en.title?.trim() ||
      en.shortDescription?.trim() ||
      en.badge?.trim() ||
      en.condition?.trim() ||
      en.warranty?.trim() ||
      (en.description?.length ?? 0) > 0 ||
      (en.features?.length ?? 0) > 0 ||
      (en.specs?.length ?? 0) > 0
  );
  return hasAny ? 'partial' : 'missing';
}

export interface DraftDiffSummary {
  added: number;
  edited: number;
  deleted: number;
  reordered: boolean;
  totalChanges: number;
}

export function computeDraftDiff(
  initial: RawProduct[],
  current: RawProduct[]
): DraftDiffSummary {
  const initialMap = new Map(initial.map((p) => [p.slug, JSON.stringify(cleanProductForSave(p))]));
  const currentMap = new Map(current.map((p) => [p.slug, JSON.stringify(cleanProductForSave(p))]));

  let added = 0;
  let edited = 0;
  let deleted = 0;

  for (const [slug, serialized] of currentMap.entries()) {
    const prev = initialMap.get(slug);
    if (!prev) {
      added++;
    } else if (prev !== serialized) {
      edited++;
    }
  }

  for (const slug of initialMap.keys()) {
    if (!currentMap.has(slug)) {
      deleted++;
    }
  }

  const initialSlugs = initial.map((p) => p.slug);
  const currentSlugs = current.map((p) => p.slug);
  const reordered =
    added === 0 &&
    deleted === 0 &&
    initialSlugs.some((slug, idx) => currentSlugs[idx] !== slug);

  return {
    added,
    edited,
    deleted,
    reordered,
    totalChanges: added + edited + deleted + (reordered ? 1 : 0),
  };
}

export function saveProductsDraft(products: RawProduct[]): void {
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadProductsDraft(): RawProduct[] | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RawProduct[]) : null;
  } catch {
    return null;
  }
}

export function clearProductsDraft(): void {
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

// IndexedDB helpers for queued image uploads
function openUploadDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open(UPLOAD_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(UPLOAD_STORE_NAME)) {
        db.createObjectStore(UPLOAD_STORE_NAME, { keyPath: 'path' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Could not open IndexedDB'));
  });
}

export async function getAllPendingUploads(): Promise<PendingImageUpload[]> {
  if (!('indexedDB' in window)) return [];
  const db = await openUploadDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(UPLOAD_STORE_NAME, 'readonly');
    const req = tx.objectStore(UPLOAD_STORE_NAME).getAll();
    req.onsuccess = () => resolve((req.result as PendingImageUpload[]) ?? []);
    req.onerror = () => reject(req.error ?? new Error('Failed to read pending uploads'));
  });
}

export async function savePendingUpload(upload: PendingImageUpload): Promise<void> {
  if (!('indexedDB' in window)) return;
  const db = await openUploadDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(UPLOAD_STORE_NAME, 'readwrite');
    tx.objectStore(UPLOAD_STORE_NAME).put(upload);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save pending upload'));
  });
}

export async function deletePendingUpload(path: string): Promise<void> {
  if (!('indexedDB' in window)) return;
  const db = await openUploadDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(UPLOAD_STORE_NAME, 'readwrite');
    tx.objectStore(UPLOAD_STORE_NAME).delete(path);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to delete pending upload'));
  });
}

export async function clearAllPendingUploads(): Promise<void> {
  if (!('indexedDB' in window)) return;
  const db = await openUploadDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(UPLOAD_STORE_NAME, 'readwrite');
    tx.objectStore(UPLOAD_STORE_NAME).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to clear pending uploads'));
  });
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export async function processImageFileForUpload(
  file: File,
  options: { compress?: boolean; maxDimension?: number; quality?: number } = {}
): Promise<{ base64: string; mimeType: string; fileName: string; previewDataUrl: string; sizeBytes: number }> {
  const { compress = true, maxDimension = 1600, quality = 0.85 } = options;

  if (!compress || file.type === 'image/gif') {
    const buf = await file.arrayBuffer();
    const base64 = arrayBufferToBase64(buf);
    const mimeType = file.type || 'image/jpeg';
    return {
      base64,
      mimeType,
      fileName: file.name,
      previewDataUrl: `data:${mimeType};base64,${base64}`,
      sizeBytes: buf.byteLength,
    };
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Kunde inte läsa bilden ${file.name}`));
      el.src = objectUrl;
    });

    const scale = Math.min(1, maxDimension / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable.');
    }
    ctx.drawImage(img, 0, 0, width, height);

    const outMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Image compression failed'))),
        outMime,
        outMime === 'image/jpeg' ? quality : undefined
      );
    });

    const buf = await blob.arrayBuffer();
    const base64 = arrayBufferToBase64(buf);
    const baseName = file.name.replace(/\.[^.]+$/, '');
    const ext = outMime === 'image/png' ? '.png' : '.jpg';

    return {
      base64,
      mimeType: outMime,
      fileName: `${baseName}${ext}`,
      previewDataUrl: `data:${outMime};base64,${base64}`,
      sizeBytes: buf.byteLength,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function sanitizeUploadFileName(fileName: string): string {
  const dot = fileName.lastIndexOf('.');
  const rawBase = dot > 0 ? fileName.slice(0, dot) : fileName;
  const ext = dot > 0 ? fileName.slice(dot).toLowerCase() : '.jpg';
  const cleanBase = rawBase
    .trim()
    .replace(/[åä]/gi, 'a')
    .replace(/ö/gi, 'o')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'image';
  return `${cleanBase}${ext}`;
}
