/* Warning lights, drawn for this template on a field of 64 by 48. */
const line = (d: string) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
export const icons: Record<string, string> = {
  oil: `${line('M6 18l10 4h22l16-10M16 22v16h22l12-22M22 22v-6h10v6')}<path d="M58 20q5 8 0 10-5-2 0-10z" fill="currentColor"/>`,
  heat: line('M30 30V6h6v24M36 12h8M36 20h8M33 30a5 5 0 100 10 5 5 0 000-10M6 40q5-5 10 0t10 0M40 40q5-5 10 0t10 0'),
  brake: line('M32 10a14 14 0 100 28 14 14 0 000-28M32 17v9M32 32v.1M12 8a24 24 0 000 32M52 8a24 24 0 010 32'),
  charge: line('M8 16h48v24H8zM16 16v-6h8v6M40 16v-6h8v6M16 28h8M40 28h8M44 24v8'),
  engine: line('M16 16h8l4-4h14l6 6v4h6v-4h4v18h-4v-4h-6v6H28l-8-8h-4zM8 18v16M8 26h8M28 12V6M22 6h14'),
  abs: `${line('M32 8a16 16 0 100 32 16 16 0 000-32M10 8a24 24 0 000 32M54 8a24 24 0 010 32')}<text x="32" y="29" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">ABS</text>`,
  airbag: line('M22 6a4 4 0 100 8 4 4 0 000-8M20 20l-6 20h18l4 6M20 20l10 10h8M42 14a9 9 0 100 18 9 9 0 000-18'),
  filter: `${line('M2 24h10M52 24h10M12 12h40v24H12z')}<g fill="currentColor"><circle cx="22" cy="20" r="2.500"/><circle cx="32" cy="20" r="2.500"/><circle cx="42" cy="20" r="2.500"/><circle cx="22" cy="29" r="2.500"/><circle cx="32" cy="29" r="2.500"/><circle cx="42" cy="29" r="2.500"/></g>`,
  tyre: line('M18 8c-8 8-8 20 0 28h28c8-8 8-20 0-28M22 36v5M29 36v5M36 36v5M42 36v5M32 12v12M32 30v.1'),
  wash: line('M8 40a30 30 0 0148 0M20 34L36 14M32 6v0M18 10q-4 0-6 4M46 10q4 0 6 4M32 10V4'),
};
