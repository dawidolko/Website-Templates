/* Three rooms, each drawn twice: as it was found and as it is now. */
const door = (x: number, now: boolean) => now
  ? `<path d="M${x - 14} 440V120h188v320z" fill="var(--rd)"/><path d="M${x} 440V134h160v306z" fill="var(--ra)"/><g fill="none" stroke="var(--rd)" stroke-width="5"><path d="M${x + 18} 152h54v100h-54zM${x + 88} 152h54v100h-54zM${x + 18} 270h54v150h-54zM${x + 88} 270h54v150h-54z"/></g><circle cx="${x + 146}" cy="286" r="7" fill="var(--rg)"/>`
  : `<path d="M${x - 6} 440V128h172v312z" fill="#d5d8da"/><path d="M${x} 440V134h160v306z" fill="#eceeef"/><path d="M${x + 134} 284h18v6h-18z" fill="#8b9196"/>`;
const swags = (count: number) => Array.from({ length: count }, (_, index) => {
  const x = (900 / count) * index;
  const w = 900 / count;
  return `<path d="M${x} 52q${w / 2} 74 ${w} 0" fill="none" stroke="var(--rl)" stroke-width="11" stroke-dasharray="3 5"/><path d="M${x} 52q${w / 2} 74 ${w} 0" fill="none" stroke="var(--rl)" stroke-width="3"/><circle cx="${x + w / 2}" cy="92" r="7" fill="var(--rg)"/><path d="M${x} 40v40" stroke="var(--rg)" stroke-width="6"/>`;
}).join('');
const boards = (now: boolean) => now
  ? `<path d="M0 440h900v80H0z" fill="var(--ra)"/><g stroke="var(--rd)" stroke-width="3">${Array.from({ length: 19 }, (_, index) => `<path d="M${index * 50} 440l${(index - 9) * 16} 80"/>`).join('')}<path d="M0 462h900M0 490h900" opacity=".5"/></g>`
  : '<path d="M0 440h900v80H0z" fill="#b9bec2"/>';
const wall = (now: boolean, dado = true) => now
  ? `<path d="M0 0h900v440H0z" fill="var(--rw)"/>${dado ? '<path d="M0 300h900v140H0z" fill="var(--rd)"/><path d="M0 292h900v10H0z" fill="var(--rg)"/>' : ''}<path d="M0 0h900v26H0z" fill="var(--rl)"/><path d="M0 26h900v6H0z" fill="var(--rg)"/>`
  : '<path d="M0 0h900v440H0z" fill="#f4f5f5"/><path d="M0 428h900v12H0z" fill="#dfe2e4"/><path d="M0 0h900v20H0z" fill="#ffffff"/>';

const hall = (now: boolean) => `${wall(now)}${now ? swags(5) : '<path d="M250 40h400v12H250z" fill="#cfd4d8"/><path d="M262 52h376v5H262z" fill="#ffffff"/>'}${door(370, now)}${boards(now)}${now
  ? '<path d="M356 120a94 74 0 01188 0z" fill="var(--rl)"/><g stroke="var(--rd)" stroke-width="5" fill="none"><path d="M356 120a94 74 0 01188 0M450 120V46M450 120l-62-52M450 120l62-52"/></g><g stroke="var(--rd)" stroke-width="9" fill="none" stroke-linecap="round"><path d="M730 440V190M700 440l30-36 30 36M704 216q26 20 52 0M700 190q30 26 60 0"/></g><path d="M742 214c34 6 34 92 26 150h-42c-4-60-8-130 16-150z" fill="var(--rp)"/><path d="M110 440v-96h150v96zM100 344h170v-14H100z" fill="var(--ra)"/><path d="M140 330c-8-40 0-58 22-66 22 8 30 26 22 66z" fill="var(--rp)"/><g stroke="var(--rl)" stroke-width="5" fill="none"><path d="M162 266c-4-44-30-52-34-76M162 266c0-50 14-66 16-92M162 266c8-34 32-40 44-56"/></g>'
  : '<g fill="#dde1e4"><path d="M96 320h180v100H96z"/></g><g stroke="#c3c9cd" stroke-width="4"><path d="M116 326v88M136 326v88M156 326v88M176 326v88M196 326v88M216 326v88M236 326v88M256 326v88"/></g><path d="M700 300h110v140H700z" fill="#cfd4d8"/>'}`;
const station = (now: boolean) => `${wall(now)}${door(70, now)}${boards(now)}${now
  ? '<circle cx="450" cy="150" r="70" fill="var(--rd)"/><circle cx="450" cy="150" r="58" fill="#fffdf6"/><g stroke="#22252b" stroke-width="7" stroke-linecap="round"><path d="M450 150V108M450 150l30 18"/></g><path d="M640 280V120q0-40 70-40t70 40v160z" fill="var(--rd)"/><path d="M656 280V130q0-32 54-32t54 32v150z" fill="var(--rl)"/><path d="M710 98v182M656 190h108" stroke="var(--rd)" stroke-width="5"/><path d="M624 280h172v18H624z" fill="var(--ra)"/><path d="M310 300h290v70H310zM296 370h318v18H296z" fill="var(--ra)"/><g stroke="var(--rd)" stroke-width="6"><path d="M330 300v70M370 300v70M410 300v70M450 300v70M490 300v70M530 300v70M570 300v70M316 388v52M594 388v52M455 388v52"/></g>'
  : '<path d="M640 110h140v170H640z" fill="#dfe3e6"/><path d="M640 110h140v170H640z" fill="none" stroke="#c3c9cd" stroke-width="6"/><g fill="#8fa0ad"><path d="M320 340h70v50h-70zM410 340h70v50h-70zM500 340h70v50h-70z"/></g><path d="M310 390h270v8H310zM340 398h8v42h-8zM542 398h8v42h-8z" fill="#6d767d"/><path d="M400 120h110v70H400z" fill="#20262b"/><path d="M414 146h66v6h-66zM414 160h44v6h-44z" fill="#ffd451"/>'}`;
const tiles = Array.from({ length: 6 * 18 }, (_, index) => {
  const [x, y] = [(index % 18) * 50, 190 + Math.floor(index / 18) * 42];
  return `<path d="M${x + 25} ${y + 8}l12 13-12 13-12-13z" fill="var(--rp)"/>`;
}).join('');
const kitchen = (now: boolean) => `${wall(now, false)}${now
  ? `<path d="M0 190h900v250H0z" fill="var(--rl)"/>${tiles}<g stroke="var(--rw)" stroke-width="3">${Array.from({ length: 19 }, (_, index) => `<path d="M${index * 50} 190v250"/>`).join('')}${Array.from({ length: 6 }, (_, index) => `<path d="M0 ${190 + index * 42}h900"/>`).join('')}</g><path d="M0 180h900v12H0z" fill="var(--rg)"/>`
  : '<path d="M0 250h900v90H0z" fill="#e6e9eb"/>'}${boards(now)}${now
  ? '<path d="M330 60h240v110H330z" fill="var(--rd)"/><path d="M342 72h102v86H342zM456 72h102v86H456z" fill="#d9edf6"/><path d="M80 230h210v210H80z" fill="var(--rd)"/><path d="M66 216h238v18H66z" fill="#2a2d31"/><path d="M104 262h72v60h-72zM194 262h72v60h-72zM104 340h162v74H104z" fill="#2a2d31"/><g fill="var(--rg)"><circle cx="186" cy="292" r="5"/><path d="M130 352h110v7H130z"/></g><path d="M118 216v-26h64v26zM182 196h26" fill="var(--rp)" stroke="var(--rp)" stroke-width="7"/><path d="M430 330h380v18H430zM450 348h16v92h-16zM774 348h16v92h-16z" fill="var(--ra)"/><path d="M590 330c0-26 60-26 60 0z" fill="var(--rp)"/><circle cx="608" cy="304" r="13" fill="var(--rg)"/><circle cx="632" cy="304" r="13" fill="var(--rg)"/><path d="M640 118h220v10H640z" fill="var(--ra)"/><g fill="#fffdf6" stroke="var(--rp)" stroke-width="5"><circle cx="672" cy="92" r="24"/><circle cx="732" cy="92" r="24"/><circle cx="792" cy="92" r="24"/></g>'
  : '<path d="M330 60h240v110H330z" fill="#dfe3e6"/><path d="M342 72h216v86H342z" fill="#c9dbe4"/><g fill="#cfd4d8"><path d="M60 300h780v140H60z"/><path d="M620 50h220v120H620z"/></g><path d="M46 288h808v14H46z" fill="#8b9196"/><g fill="none" stroke="#aab1b6" stroke-width="4"><path d="M255 302v138M450 302v138M645 302v138M730 50v120"/></g><path d="M100 278h110v10H100z" fill="#33393e"/>'}`;

export const rooms: Record<string, (now: boolean) => string> = { hall, station, kitchen };
