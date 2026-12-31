/*
 * The one file to edit first: name, jobs, warning lights, hours, people and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (car -> --car).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'vest',
    name: 'Safety vest',
    light: { bg: '#d8f03a', ink: '#15180a', muted: '#414818', line: '#9fb41c', brand: '#15180a', 'on-brand': '#ffffff', car: '#d42a1f', steel: '#3c4247', floor: '#565c60', pick: '#0a3fd1', 'on-pick': '#ffffff', surface: '#ffffff', 'surface-ink': '#15180a', 'surface-muted': '#54584a', 'surface-line': '#d3d6c8', error: '#a01408' },
    dark: { bg: '#15170e', ink: '#f3f6e4', muted: '#b9bfa0', line: '#454a32', brand: '#d8f03a', 'on-brand': '#15180a', car: '#d8392e', steel: '#7b8387', floor: '#2b2e24', pick: '#d8f03a', 'on-pick': '#15180a', surface: '#22251a', 'surface-ink': '#f3f6e4', 'surface-muted': '#bcc2a6', 'surface-line': '#4b5038', error: '#ffb3a8' },
  },
  {
    id: 'primer',
    name: 'Primer grey',
    light: { bg: '#cfd8dd', ink: '#111a20', muted: '#3d4c55', line: '#95a6b0', brand: '#111a20', 'on-brand': '#ffffff', car: '#1b5fc4', steel: '#46525a', floor: '#5f6b73', pick: '#c62a00', 'on-pick': '#ffffff', surface: '#ffffff', 'surface-ink': '#111a20', 'surface-muted': '#4e5c65', 'surface-line': '#cdd6db', error: '#a01408' },
    dark: { bg: '#11181d', ink: '#ecf2f5', muted: '#a9b8c1', line: '#3a4851', brand: '#ecf2f5', 'on-brand': '#11181d', car: '#2f74dc', steel: '#7d8c95', floor: '#263038', pick: '#ff9c7a', 'on-pick': '#331004', surface: '#1b252c', 'surface-ink': '#ecf2f5', 'surface-muted': '#aebdc6', 'surface-line': '#43525c', error: '#ffb3a8' },
  },
  {
    id: 'pink',
    name: 'Show car',
    light: { bg: '#ffb2ca', ink: '#2b0716', muted: '#622a40', line: '#dc7f9d', brand: '#2b0716', 'on-brand': '#ffffff', car: '#0c7d73', steel: '#4a3a42', floor: '#8c5266', pick: '#5b17a8', 'on-pick': '#ffffff', surface: '#fffafb', 'surface-ink': '#2b0716', 'surface-muted': '#6b4353', 'surface-line': '#ecd0d9', error: '#a01408' },
    dark: { bg: '#260a16', ink: '#ffeaf1', muted: '#d9a9bb', line: '#673246', brand: '#ffb2ca', 'on-brand': '#2b0716', car: '#1b9c90', steel: '#8d7580', floor: '#451a2b', pick: '#ffd84f', 'on-pick': '#2b1a00', surface: '#391424', 'surface-ink': '#ffeaf1', 'surface-muted': '#dcb0c0', 'surface-line': '#713c50', error: '#ffb3a8' },
  },
];

export const site = {
  name: 'Car Care',
  title: 'Car Care: garage website template',
  description: 'A free website template for a garage: lift the car on the ramp, choose the jobs, see time and price, look up warning lights and book a slot.',
  lang: 'en',
  key: 'car-care-look',
  palette: 'vest',
  palettes,
  swatch: ['bg', 'car', 'pick'],
  nav: [
    { href: '/index.html', label: 'On the ramp' },
    { href: '/lights.html', label: 'Warning lights' },
    { href: '/garage.html', label: 'The garage' },
    { href: '/book.html', label: 'Book' },
  ],
  /* up: how high the ramp has to be for this job, in centimetres. Minutes and price with the usual parts. */
  jobs: [
    { id: 'wipers', name: 'Wiper blades', up: 0, minutes: 10, price: 38 },
    { id: 'lights', name: 'Front lights', up: 0, minutes: 25, price: 46 },
    { id: 'battery', name: 'Battery', up: 0, minutes: 20, price: 149 },
    { id: 'belt', name: 'Timing belt', up: 40, minutes: 240, price: 520 },
    { id: 'tyres', name: 'Change of tyres', up: 60, minutes: 40, price: 64 },
    { id: 'brakes', name: 'Brakes, one axle', up: 60, minutes: 90, price: 235 },
    { id: 'shocks', name: 'Shock absorbers', up: 100, minutes: 150, price: 390 },
    { id: 'oil', name: 'Oil and filter', up: 165, minutes: 30, price: 98 },
    { id: 'exhaust', name: 'Exhaust', up: 165, minutes: 75, price: 280 },
  ],
  /* when: 0 stop now, 1 drive here today, 2 this week, 3 at the next stop for fuel. */
  when: ['Stop and switch off', 'Come today', 'Come this week', 'At the next filling station'],
  lights: [
    { id: 'oil', name: 'Oil pressure', red: true, when: 0, text: 'The engine gets no oil. Stop where it is safe, switch off and do not start it again, not even for the last kilometre. Ring us, we fetch it.', job: 'oil' },
    { id: 'heat', name: 'Engine too hot', red: true, when: 0, text: 'Stop, switch off, wait half an hour. Do not open the cap of the cooling water, it is under pressure and boiling.', job: '' },
    { id: 'brake', name: 'Brakes', red: true, when: 0, text: 'First look whether the handbrake is on. If the light stays, there may be brake fluid missing, and then the car must not move.', job: 'brakes' },
    { id: 'charge', name: 'Battery is not charging', red: true, when: 1, text: 'You drive on what is left in the battery, often less than half an hour. Radio and heating off, come straight here, do not switch off on the way.', job: 'battery' },
    { id: 'engine', name: 'Engine', red: false, when: 2, text: 'Shines quietly: come this week. Blinks: take your foot off, the engine is misfiring and ruins the catalytic converter.', job: '' },
    { id: 'abs', name: 'ABS', red: false, when: 2, text: 'The brakes work, but the wheels can lock when you brake hard. Keep more distance until we have seen it.', job: 'brakes' },
    { id: 'airbag', name: 'Airbag', red: false, when: 2, text: 'In a crash it might not open. Often it is only a plug under the seat, still please let us look.', job: '' },
    { id: 'filter', name: 'Soot filter', red: false, when: 2, text: 'A diesel that knows only the city. Twenty minutes on a fast road often clean the filter. If the light comes back, come round.', job: 'exhaust' },
    { id: 'tyre', name: 'Tyre pressure', red: false, when: 3, text: 'Look at all four. If one is flat, do not drive on it. If not, check them cold and fill them up. The numbers stand in the door frame.', job: 'tyres' },
    { id: 'wash', name: 'Washer fluid', red: false, when: 3, text: 'The only one you can mend with a watering can. In winter with antifreeze.', job: 'wipers' },
  ],
  times: ['08:00', '10:00', '13:00', '15:00'],
  hours: [['Monday to Friday', '7:30 to 17:30'], ['Saturday', '9 to 12, only tyres'], ['At night', 'Key box beside the gate']],
  people: [
    { name: 'Rosa Quint', text: 'Master mechanic. Explains everything twice, the second time with the old part in her hand.' },
    { name: 'Malte', text: 'Brakes and suspension. Drives your car once round the lake before he believes it.' },
    { name: 'Samira', text: 'Electrics. Reads fault codes as other people read the paper.' },
    { name: 'Big Jan', text: 'Tyres. Has forgotten more wheel nuts than you will ever meet.' },
  ],
  rules: [
    ['You see the old part', 'It lies in a box on the passenger seat, unless you do not want it.'],
    ['The price holds', 'If we find more, we ring first. No answer, no work.'],
    ['Two years on parts and work', 'Also if you sell the car. The paper goes with it.'],
    ['A bicycle while you wait', 'Four of them stand beside the gate. One has a child seat.'],
  ],
  phone: '+00 000 000 035',
  email: 'ramp@example.com',
  address: ['Car Care, Ramp Two', '48 Canal Road', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
