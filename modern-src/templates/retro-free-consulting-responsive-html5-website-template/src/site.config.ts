/*
 * The one file to edit first: name, stations of the dial, faults, radios for sale, tickets, colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (wall -> --wall).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'front',
    name: 'Front room',
    light: { bg: '#a9c2cd', print: '#9ab6c2', ink: '#1a2329', muted: '#33434c', line: '#6f8f9d', brand: '#6b1d1f', 'on-brand': '#ffffff', case: '#6b1d1f', edge: '#4a1113', 'on-case': '#fbeee3', cloth: '#d9c9ab', thread: '#a88f66', glass: '#f7f1dc', 'on-glass': '#2a1d14', needle: '#c8201c', key: '#f2ead5', shelf: '#4d3426', surface: '#f4f7f8', eye: '#4fd07f', error: '#96180f' },
    dark: { bg: '#1f2d35', print: '#273842', ink: '#eaf1f4', muted: '#b0c1ca', line: '#4b626e', brand: '#f0b6ae', 'on-brand': '#350c0d', case: '#5c181a', edge: '#2f0a0b', 'on-case': '#fbeee3', cloth: '#a89777', thread: '#6f5c3d', glass: '#fff3cf', 'on-glass': '#2a1d14', needle: '#c8201c', key: '#e0d6bd', shelf: '#291a12', surface: '#17222a', eye: '#4fd07f', error: '#ffb3a8' },
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    light: { bg: '#d3e6d6', print: '#c5dcca', ink: '#16281e', muted: '#3b5244', line: '#84a78e', brand: '#0d5a4b', 'on-brand': '#ffffff', case: '#fbfaf2', edge: '#c9cdbf', 'on-case': '#16281e', cloth: '#e88f7d', thread: '#c8624f', glass: '#0d5a4b', 'on-glass': '#f3fbf4', needle: '#ffb9ab', key: '#f0a193', shelf: '#cf5b46', surface: '#f8fbf8', eye: '#0aa35f', error: '#96180f' },
    dark: { bg: '#15261d', print: '#1d3227', ink: '#eaf5ed', muted: '#aac5b3', line: '#3f5e4b', brand: '#a9e3cc', 'on-brand': '#06281f', case: '#d5d8cb', edge: '#8f9688', 'on-case': '#16281e', cloth: '#b86655', thread: '#843e30', glass: '#0b4a3e', 'on-glass': '#e9fbf0', needle: '#ffb9ab', key: '#d98a7b', shelf: '#742c1f', surface: '#0f1d16', eye: '#0aa35f', error: '#ffb3a8' },
  },
  {
    id: 'bench',
    name: 'Workbench',
    light: { bg: '#d9d8d4', print: '#cbcac5', ink: '#1c1c1b', muted: '#4b4a47', line: '#98968f', brand: '#1d3f7a', 'on-brand': '#ffffff', case: '#8a5a35', edge: '#5b3718', 'on-case': '#ffffff', cloth: '#3f3b37', thread: '#5d5751', glass: '#dbe9f5', 'on-glass': '#12233f', needle: '#1d3f7a', key: '#f3f2ee', shelf: '#38393b', surface: '#f7f7f5', eye: '#41c97a', error: '#96180f' },
    dark: { bg: '#232323', print: '#2c2c2b', ink: '#f1f0ec', muted: '#bdbbb4', line: '#55544f', brand: '#a9c8ff', 'on-brand': '#0c1f42', case: '#6b4424', edge: '#3a220d', 'on-case': '#ffffff', cloth: '#191817', thread: '#3b3835', glass: '#cfe3f6', 'on-glass': '#12233f', needle: '#1d3f7a', key: '#d8d6cf', shelf: '#111112', surface: '#1a1a1a', eye: '#41c97a', error: '#ffb3a8' },
  },
];

export const site = {
  name: 'Retro',
  title: 'Retro: radio repair shop website template',
  description: 'A free website template for a repair shop: a radio whose stations are the services, a fault finder, restored radios for sale and a look at your repair ticket.',
  lang: 'en',
  key: 'retro-look',
  palette: 'front',
  palettes,
  swatch: ['bg', 'case', 'glass'],
  nav: [
    { href: '/index.html', label: 'Radio' },
    { href: '/faults.html', label: 'What is wrong with it?' },
    { href: '/radios.html', label: 'For sale' },
    { href: '/ticket.html', label: 'Your repair' },
    { href: '/shop.html', label: 'The shop' },
  ],
  /* at: place on the dial from 0 to 1000. row: line in which the name stands, 1 to 3. notes: the tune, in hertz. */
  stations: [
    { at: 70, row: 1, name: 'Valves', text: 'We measure every valve and change only the tired ones. Most radios need one new valve, and some need none.', price: '€45 to €110', time: 'one week', notes: [262, 330, 392, 330] },
    { at: 225, row: 3, name: 'Hum and crackle', text: 'Old capacitors dry out. We change them, clean the contacts and hide the new parts in the old shells.', price: '€80 to €140', time: 'two weeks', notes: [220, 262, 330, 440] },
    { at: 400, row: 2, name: 'Cloth and cone', text: 'A torn cone is mended with paper and glue, the way it was made. For the front we have forty kinds of cloth.', price: '€60 to €120', time: 'one week', notes: [294, 370, 440, 370] },
    { at: 565, row: 1, name: 'Wood and lacquer', text: 'Scratches go, stories may stay. You tell us which ring on the lid was your grandmother’s cup.', price: '€90 to €260', time: 'three weeks', notes: [247, 311, 370, 494] },
    { at: 745, row: 3, name: 'Phone inside', text: 'A small receiver behind the back wall plays your phone through the old speaker. No hole, and it comes out again.', price: '€95', time: 'three days', notes: [330, 415, 494, 659] },
    { at: 915, row: 2, name: 'Car radios', text: 'From the years when a car had one speaker and one good song. We do 6 and 12 volt.', price: '€70 to €180', time: 'two weeks', notes: [196, 247, 294, 392] },
  ],
  faults: [
    { ask: 'Nothing happens, not even a light', cause: 'A fuse, the cord or the switch', text: 'Three small things that cost little. Please do not put in a stronger fuse, the weak one did its work.', price: '€35 to €60', stop: false },
    { ask: 'The light is on, but it is silent', cause: 'A valve or the output transformer', text: 'Look through the back wall without opening it: do all valves glow? Tell us which one stays dark.', price: '€45 to €130', stop: false },
    { ask: 'It hums, even when it is turned down', cause: 'The big capacitors of the power supply', text: 'They have dried out. It still plays, but every hour strains the transformer, and that is the dear part.', price: '€80 to €110', stop: true },
    { ask: 'It crackles when I turn the volume', cause: 'Dust in the control', text: 'Turn the knob twenty times from end to end. If that does not help, it needs a cleaning.', price: '€0 to €35', stop: false },
    { ask: 'The station wanders off', cause: 'Warm parts that change their value', text: 'Normal in the first ten minutes. If it goes on after that, two small capacitors want to be changed.', price: '€50 to €80', stop: false },
    { ask: 'It smells warm or sweet', cause: 'A transformer or a resistor is burning', text: 'Leave it unplugged. Bring it as it is, we will find the place by the colour.', price: '€90 to €190', stop: true },
    { ask: 'It tickles when I touch it', cause: 'The case is live', text: 'Leave it unplugged and tell everybody at home. We make it safe before we do anything else.', price: '€40 to €90', stop: true },
  ],
  radios: [
    { name: 'Marit', year: 1956, price: 390, text: 'Big warm voice, a green eye, one ring from a cup on the lid. We left it.', shape: 'wide', body: '#7a4a2a', cloth: '#d8c69d', dial: '#f7ecd0' },
    { name: 'Olle', year: 1961, price: 240, text: 'Slim, for a shelf. Phone receiver inside.', shape: 'slim', body: '#c9dcd4', cloth: '#f4f1e6', dial: '#1d4a45' },
    { name: 'Tosca', year: 1938, price: 620, text: 'Bakelite without a crack, which is rare. Plays medium wave, best at night.', shape: 'arch', body: '#3a2320', cloth: '#a58a5b', dial: '#efe3c4' },
    { name: 'Pip', year: 1964, price: 160, text: 'Takes six big batteries to the lake. The handle is new, the leather is not.', shape: 'case', body: '#b7372e', cloth: '#ece7da', dial: '#fdfaf0' },
    { name: 'Anselm', year: 1952, price: 450, text: 'Has two speakers and wants a room of its own.', shape: 'wide', body: '#2c3b52', cloth: '#b9b19b', dial: '#e6eef4' },
    { name: 'Lumi', year: 1959, price: 0, text: 'Belonged to a lighthouse keeper. Sold in December, shown because we miss it.', shape: 'slim', body: '#e4ddcb', cloth: '#8a5a48', dial: '#8c2a22' },
  ],
  steps: ['Arrived', 'Measured', 'You said yes', 'Repaired', 'Played for eight hours', 'Ready'],
  /* Made-up tickets for the preview. A real shop would ask its own system here. */
  tickets: {
    'RT-0412': { what: 'Marit, 1956, hums', at: 4, price: '€96', log: ['3 December: arrived, with a photo of its first owner', '4 December: two dry capacitors, one tired valve', '7 December: you said yes on the phone', '18 December: new parts in the old shells', '21 December: playing on the bench since nine'] },
    'RT-0427': { what: 'Kitchen radio, white, silent', at: 1, price: 'open', log: ['28 December: arrived', '30 December: measured, the output transformer is broken. We ring you with a price'] },
    'RT-0398': { what: 'Car radio, 6 volt, 1955', at: 5, price: '€140', log: ['21 November: arrived without its knobs', '24 November: measured', '25 November: you said yes', '9 December: repaired, knobs turned on the lathe', '10 December: played for eight hours', '11 December: ready. It waits on the shelf beside the door'] },
  } as Record<string, { what: string; at: number; price: string; log: string[] }>,
  hours: [['Tuesday to Friday', '10 to 18'], ['Saturday', '9 to 13'], ['Sunday, Monday', 'we listen']],
  people: [
    { name: 'Edda Rask', text: 'Learned from her uncle, who learned in the merchant navy. Finds a fault by ear before the meter is warm.' },
    { name: 'Jory Venn', text: 'Wood, lacquer and cloth. Was a violin maker until the first radio came in with a broken corner.' },
  ],
  phone: '+00 000 000 032',
  email: 'shop@example.com',
  address: ['Retro Radio Repair', '9 Lantern Street', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
