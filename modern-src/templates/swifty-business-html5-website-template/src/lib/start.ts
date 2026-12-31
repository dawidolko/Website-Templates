/*
 * One script for all pages, so that the browser never has to fetch a second file: this is what lets the
 * pages work after a double click, without a server.
 */
import { book } from './book';
import { load } from './load';
import { weeks } from './weeks';

if (document.querySelector('[data-van]')) load();
if (document.querySelector('[data-list]')) book();
if (document.querySelector('[data-weeks]')) weeks();
