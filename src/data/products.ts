// src/data/products.ts
import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/config';
import { resolveImage } from '../utils/images';
import rawProductsData from './products.json';

export const resolveProductImage = resolveImage;

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductLocalization {
  title?: string;
  badge?: string;
  condition?: string;
  warranty?: string;
  shortDescription?: string;
  description?: string[];
  features?: string[];
  specs?: ProductSpec[];
}

export type ProductCategory = 'kontroller' | 'reservdelar' | 'konsoler' | 'tillbehor';

export type ProductStatus = 'in_stock' | 'few_left' | 'made_to_order' | 'sold_out';

export interface Product {
  slug: string;             // URL-slug, t.ex. "ps5-dualsense-white-tmr-174" -> /produkter/ps5-dualsense-white-tmr-174
  title: string;            // Produktens fulla namn
  price: number;            // Pris i SEK (t.ex. 699)
  originalPrice?: number;   // Ev. tidigare pris / ordinarie pris för att visa rabatt (t.ex. 899)
  category: ProductCategory;// Kategori för filtrering i butiken
  status: ProductStatus;    // Lagerstatus
  badge?: string;           // Visas som tagg över bilden, t.ex. "🧲 TMR Elektromagnetisk", "⚡ Retro med TMR"
  condition: string;        // T.ex. "Professionellt renoverad & TMR-uppgraderad"
  warranty: string;         // T.ex. "6 månaders full funktionsgaranti"
  shortDescription: string; // Kort ingress till produktkortet i galleriet
  description: string[];    // Stycken med utförlig beskrivning på produktsidan
  features: string[];       // Punktlista med egenskaper/vad som ingår
  specs: ProductSpec[];     // Specifikationstabell
  images: (string | ImageMetadata)[];         // Flera bilder stöds! Första bilden visas som huvudbild
  i18n?: {
    en?: ProductLocalization;
  };
}

/**
 * Serialized representation stored in src/data/products.json.
 * Archived entries remain editable in the admin UI but are omitted from the public storefront.
 */
export interface RawProduct extends Omit<Product, 'images'> {
  images: string[];
  archived?: boolean;
}

export const rawProducts: RawProduct[] = rawProductsData as RawProduct[];

export const products: Product[] = rawProducts
  .filter((p) => !p.archived)
  .map((p) => ({
    ...p,
    images: p.images.map(resolveProductImage),
  }));

// Helper functions för att hämta produkter
export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getLocalizedProduct(product: Product, lang: Locale): Product {
  if (lang === 'en' && product.i18n?.en) {
    const en = product.i18n.en;
    return {
      ...product,
      title: en.title ?? product.title,
      badge: en.badge ?? product.badge,
      condition: en.condition ?? product.condition,
      warranty: en.warranty ?? product.warranty,
      shortDescription: en.shortDescription ?? product.shortDescription,
      description: en.description ?? product.description,
      features: en.features ?? product.features,
      specs: en.specs ?? product.specs,
    };
  }
  return product;
}
