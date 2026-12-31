/* The photos of the trips by the name that site.config.ts gives them. */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/*.jpg', { eager: true });
export const photo = (name: string) => files[`../assets/${name}.jpg`]!.default;
