/*
 * One script for all pages, so that the browser never has to fetch a second file: this is what lets the
 * pages work after a double click, without a server.
 */
import { claps } from './claps';
import { office } from './office';

if (document.querySelector('[data-fixes]')) office();
claps();
