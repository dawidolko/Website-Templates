/* The posts, newest first, with their address, date in words and the minutes they take to read. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export const posts = async () => (await getCollection('posts')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
export const address = (post: Post) => `/posts/${post.id}.html`;
export const when = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const minutes = (post: Post) => Math.max(1, Math.round((post.body ?? '').split(/\s+/).length / 210));
