/* Finds the picture of a room by the name given in site.config.ts. */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/*.jpg', { eager: true });

export const photo = (name: string) => files[`../assets/${name}.jpg`].default;
