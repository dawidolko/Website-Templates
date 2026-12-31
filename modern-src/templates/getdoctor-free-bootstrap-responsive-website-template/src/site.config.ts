/*
 * The one file to edit first: name, texts, departments, doctors, fees and colours.
 * Everything here is sample content, no real people. A palette has a light and a dark set; every
 * name in it becomes a CSS variable (sign -> --sign). The colours of the floor lines are line-*.
 */
import type { Palette } from './lib/look';

const lines = { 'line-blue': '#1b68cc', 'line-red': '#cf2348', 'line-violet': '#9a3b9c', 'line-gold': '#9a6000', 'line-green': '#0b7f5a', 'line-orange': '#c24a0c' };
const linesDark = { 'line-blue': '#86bbff', 'line-red': '#ff8fa5', 'line-violet': '#eba3e6', 'line-gold': '#ffcb66', 'line-green': '#6fe0b6', 'line-orange': '#ffa87c' };

const palettes: Palette[] = [
  {
    id: 'plum',
    name: 'Plum signs',
    light: { ...lines, bg: '#ffffff', surface: '#f3eff7', ink: '#25142f', muted: '#5f4f6b', line: '#d8cde2', brand: '#4a2160', 'on-brand': '#ffffff', error: '#a8123a' },
    dark: { ...linesDark, bg: '#21122b', surface: '#321e40', ink: '#f5eefa', muted: '#c3b0d1', line: '#543a66', brand: '#e2c4f5', 'on-brand': '#2b1238', error: '#ffb3c0' },
  },
  {
    id: 'slate',
    name: 'Blue signs',
    light: { ...lines, bg: '#ffffff', surface: '#edf3fa', ink: '#12263c', muted: '#4b6078', line: '#c9d7e6', brand: '#1a3a5f', 'on-brand': '#ffffff', error: '#a8123a' },
    dark: { ...linesDark, bg: '#10202f', surface: '#1a3047', ink: '#ebf3fb', muted: '#a9bfd6', line: '#35506c', brand: '#bcdcff', 'on-brand': '#10202f', error: '#ffb3c0' },
  },
  {
    id: 'petrol',
    name: 'Petrol signs',
    light: { ...lines, bg: '#ffffff', surface: '#e8f4f4', ink: '#0b2d33', muted: '#45656b', line: '#bfd9db', brand: '#0c4a55', 'on-brand': '#ffffff', error: '#a8123a' },
    dark: { ...linesDark, bg: '#0a262c', surface: '#123a42', ink: '#e8f6f7', muted: '#a1c3c8', line: '#2b5861', brand: '#b0e6ec', 'on-brand': '#0a262c', error: '#ffb3c0' },
  },
];

export const site = {
  name: 'GetDoctor',
  title: 'GetDoctor: clinic website template',
  description: 'A free clinic template that leads like the lines on a hospital floor: departments, doctors by room, a plan of the building and an appointment form.',
  lang: 'en',
  key: 'getdoctor-look',
  palette: 'plum',
  palettes,
  swatch: ['brand', 'surface', 'line-red'],
  currency: '€',
  nav: [
    { href: '/index.html#departments', label: 'Departments' },
    { href: '/doctors.html', label: 'Doctors' },
    { href: '/visit.html', label: 'Your visit' },
  ],
  hero: { title: 'Follow your line', text: 'Six departments, one entrance. Tell us what it is about and the right line lights up.' },
  phone: '+00 000 000 000',
  email: 'desk@example.com',
  address: ['5 Sample Avenue', '00-000 Sample City'],
  hours: [
    { days: 'Monday to Friday', time: '7:30 to 19:00' },
    { days: 'Saturday', time: '8:00 to 13:00' },
    { days: 'Sunday', time: 'Closed' },
  ],
  steps: [
    { title: 'Book', text: 'Online or by phone. You choose the hour, we send a reminder the day before.' },
    { title: 'Arrive', text: 'Show your card at the desk by the entrance. Then follow the colour of your department.' },
    { title: 'Talk', text: 'Twenty minutes for each visit. Bring your questions on paper, it helps.' },
    { title: 'Take it home', text: 'You leave with a written plan. Results come by letter or by phone, as you prefer.' },
  ],
  fees: [
    { name: 'First visit', price: 70, text: 'Twenty minutes and a written plan' },
    { name: 'Follow-up within a month', price: 40, text: 'Same doctor, same room' },
    { name: 'Heart trace (ECG) with a reading', price: 35, text: 'Results while you wait' },
    { name: 'Child check-up', price: 55, text: 'With time to play first' },
    { name: 'Vaccination visit', price: 25, text: 'The vaccine is charged separately' },
  ],
  questions: [
    { q: 'What should I bring?', a: 'Your card, a list of the medicines you take and older results, if you have them. A photo of the packaging is fine.' },
    { q: 'I will be late. What now?', a: 'Call the desk. Up to ten minutes is no trouble. After that we look for the next free hour.' },
    { q: 'Can someone come in with me?', a: 'Yes, always. Ask at the desk if you need a sign language interpreter, we order one for you.' },
    { q: 'How do I cancel?', a: 'By phone or by email until the evening before. Somebody else will be glad of the hour.' },
  ],
};

export interface Department {
  id: string;
  name: string;
  line: string;
  floor: number;
  room: string;
  short: string;
  text: string;
  treats: string[];
  prepare: string[];
  /* Words people type into the search on the start page. */
  words: string;
}

export const departments: Department[] = [
  {
    id: 'general', name: 'General practice', line: 'line-blue', floor: 0, room: '02', short: 'The first door for most things',
    text: 'Start here when you are not sure. Your doctor listens, treats what can be treated today and walks you to the right line for the rest.',
    treats: ['Fever, cough and colds', 'Blood pressure and sugar', 'Tiredness that does not pass', 'Yearly check-ups', 'Vaccinations', 'Letters and prescriptions'],
    prepare: ['Write down when it started.', 'Bring the names of your medicines.', 'Eat and drink as usual, unless you come for a blood test.'],
    words: 'fever cough cold flu tired tiredness headache blood pressure sugar vaccination vaccine prescription check-up stomach throat general not sure',
  },
  {
    id: 'heart', name: 'Heart', line: 'line-red', floor: 1, room: '11', short: 'Heart traces, blood pressure, long-term care',
    text: 'We look at how your heart works at rest, on a bicycle and over a whole day at home. You see the trace together with the doctor.',
    treats: ['Irregular heartbeat', 'High blood pressure', 'Breathlessness on the stairs', 'Care after a heart attack', 'Day-long heart monitoring'],
    prepare: ['Wear a top that opens at the front.', 'Bring older heart traces.', 'Take your medicines as usual.'],
    words: 'heart heartbeat palpitations blood pressure breathless chest pulse ecg trace cardio monitoring',
  },
  {
    id: 'children', name: 'Children', line: 'line-gold', floor: 0, room: '05', short: 'From the first week to eighteen',
    text: 'There is a separate waiting room with a low table and a real fish tank. Nobody minds noise here.',
    treats: ['Check-ups and growth', 'Vaccinations', 'Fever and rashes', 'Sleep and feeding', 'School certificates'],
    prepare: ['Bring the health book.', 'Bring a favourite toy, it gets examined too.', 'Tell us at the desk if there is a rash, we use the other door.'],
    words: 'child children baby kid son daughter school growth vaccination fever rash feeding sleep pediatric',
  },
  {
    id: 'women', name: 'Women’s health', line: 'line-violet', floor: 1, room: '14', short: 'Check-ups, pregnancy, menopause',
    text: 'You decide what happens in the visit and you can stop at any point. A second person can be in the room whenever you like.',
    treats: ['Yearly check-ups', 'Contraception', 'Pregnancy care', 'Painful periods', 'Menopause'],
    prepare: ['Note the first day of your last period.', 'Bring earlier results.', 'Ask for a woman doctor when you book, if you prefer.'],
    words: 'women woman pregnancy pregnant period contraception menopause gynaecology breast smear',
  },
  {
    id: 'skin', name: 'Skin', line: 'line-green', floor: 2, room: '21', short: 'Moles, rashes, acne',
    text: 'We look at moles with a special magnifier and keep the pictures, so that next year we can compare.',
    treats: ['Mole checks', 'Acne', 'Eczema and dry skin', 'Rashes and allergies', 'Small removals'],
    prepare: ['Come without make-up or nail varnish.', 'Take photos if the rash comes and goes.', 'Bring the creams you have tried.'],
    words: 'skin mole rash acne eczema allergy itch spots dry nail hair dermatology',
  },
  {
    id: 'joints', name: 'Bones and joints', line: 'line-orange', floor: 2, room: '26', short: 'Knees, backs, sports injuries',
    text: 'Doctors and physiotherapists share a corridor here, so you can walk from the diagnosis straight to the first exercise.',
    treats: ['Back and neck pain', 'Knees and hips', 'Sprains and sports injuries', 'Aftercare for fractures', 'Physiotherapy'],
    prepare: ['Wear shorts under your clothes.', 'Bring X-ray pictures on a disc.', 'Tell us if stairs are hard, we meet you at the lift.'],
    words: 'back knee hip shoulder neck pain joint bone sprain fracture sport injury physiotherapy ankle',
  },
];

export interface Doctor {
  id: string;
  name: string;
  department: string;
  room: string;
  focus: string;
  languages: string[];
  /* Monday is 1, Saturday is 6. */
  days: number[];
}

export const doctors: Doctor[] = [
  { id: 'linden', name: 'Dr Alma Linden', department: 'general', room: '02', focus: 'Family medicine', languages: ['English', 'Polish'], days: [1, 2, 4, 5] },
  { id: 'okoro', name: 'Dr Femi Okoro', department: 'general', room: '03', focus: 'Family medicine, travel vaccines', languages: ['English', 'French'], days: [2, 3, 5, 6] },
  { id: 'varga', name: 'Dr Ilona Varga', department: 'heart', room: '11', focus: 'Heart rhythm', languages: ['English', 'German'], days: [1, 3, 4] },
  { id: 'haddad', name: 'Dr Sami Haddad', department: 'heart', room: '12', focus: 'Blood pressure, sports hearts', languages: ['English', 'Arabic'], days: [2, 4, 5] },
  { id: 'berg', name: 'Dr Nora Berg', department: 'children', room: '05', focus: 'Babies and small children', languages: ['English', 'German'], days: [1, 2, 3, 5] },
  { id: 'silva', name: 'Dr Tomas Silva', department: 'children', room: '06', focus: 'Teenagers, allergies', languages: ['English', 'Spanish'], days: [1, 4, 6] },
  { id: 'novak', name: 'Dr Hana Novak', department: 'women', room: '14', focus: 'Pregnancy care', languages: ['English', 'Polish'], days: [1, 2, 4] },
  { id: 'reyes', name: 'Dr Lucia Reyes', department: 'women', room: '15', focus: 'Check-ups, menopause', languages: ['English', 'Spanish'], days: [3, 4, 5] },
  { id: 'lund', name: 'Dr Erik Lund', department: 'skin', room: '21', focus: 'Mole checks', languages: ['English', 'German'], days: [2, 3, 5] },
  { id: 'mori', name: 'Dr Emi Mori', department: 'joints', room: '26', focus: 'Knees and sport', languages: ['English', 'French'], days: [1, 2, 4, 5] },
];

export const floorName = (floor: number) => ['Ground floor', 'First floor', 'Second floor'][floor];
export const credit = { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' };
