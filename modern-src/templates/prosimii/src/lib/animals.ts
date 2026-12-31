/*
 * Nine animals of the night. Weights (grams) and lengths without the tail (centimetres) are rounded and stand for
 * grown animals. `fits` answers the questions in site.config.ts. A note belongs to the paragraph with the same place.
 */
export interface Animal {
  id: string; name: string; latin: string; group: string; grams: number; long: number; where: string;
  fits: Record<string, string>; lead: string; parts: { title: string; text: string; note?: string }[]; alike: [string, string];
}

export const animals: Animal[] = [
  {
    id: 'aye-aye', name: 'Aye-aye', latin: 'Daubentonia madagascariensis', group: 'Lemurs', grams: 2500, long: 40, where: 'Madagascar',
    fits: { skin: 'fur', tail: 'bushy', gait: 'climbs', size: 'heavy', home: 'madagascar' },
    lead: 'The largest primate that is awake at night, put together from spare parts: the ears of a bat, the teeth of a squirrel and one finger from somewhere else.',
    parts: [
      { title: 'The finger', text: 'The middle finger is as thin as a wire. The aye-aye taps on a branch with it, quickly, and listens for the hollow place where a larva has eaten its way. Then it opens the wood with its teeth and hooks the larva out with the same finger.', note: 'You can hear the tapping through the glass. Hold your breath and count: it is several taps a second.' },
      { title: 'The teeth', text: 'Its front teeth never stop growing. That is usual for a mouse and unheard of in any other living primate, which is why people first filed the aye-aye under squirrels.' },
      { title: 'Bad luck', text: 'In parts of Madagascar an aye-aye near the village is taken as a bad sign, and many have been killed for it. The animal itself is curious and not at all afraid of people, which does not help.', note: 'Ours does not point at anybody. It is only looking for larvae.' },
    ],
    alike: ['mouse-lemur', 'Also from Madagascar and also a lemur, but forty of them weigh as much as one aye-aye.'],
  },
  {
    id: 'tarsier', name: 'Philippine tarsier', latin: 'Carlito syrichta', group: 'Tarsiers', grams: 130, long: 12, where: 'Philippines',
    fits: { skin: 'fur', tail: 'thin', gait: 'leaps', size: 'light', home: 'asia' },
    lead: 'Two eyes with a small animal behind them. Each eye is about as big as its brain and too large to turn.',
    parts: [
      { title: 'It turns its head instead', text: 'The eyes sit fixed in the skull. To look at something, a tarsier turns its head, and it can turn it half round in either direction. If it seems to look at you over its back, it does.', note: 'Tarsier eyes do not shine in the light of a torch. They have no mirror at the back, as the eyes of lorises and lemurs do.' },
      { title: 'Only meat', text: 'Every other primate eats at least some leaves or fruit. A tarsier eats insects, spiders and now and then a lizard, and nothing that has roots.' },
      { title: 'Long feet', text: 'Its ankle bones are so long that they gave it the name: tarsus is the ankle. They work like a second pair of shins and throw the animal from trunk to trunk.' },
    ],
    alike: ['bushbaby', 'Leaps just as well, but has ears that fold and eyes that shine.'],
  },
  {
    id: 'bushbaby', name: 'Senegal bushbaby', latin: 'Galago senegalensis', group: 'Bushbabies', grams: 200, long: 16, where: 'Africa, south of the Sahara',
    fits: { skin: 'fur', tail: 'bushy', gait: 'leaps', size: 'light', home: 'africa' },
    lead: 'Named after its call, which sounds like a child in the next room. It has cost many a traveller a night.',
    parts: [
      { title: 'The jump', text: 'From a standing start a bushbaby can jump more than two metres up. The strength is stored in the tendons of its legs like in a stretched rubber band, and let go all at once.', note: 'Watch the wall on the left. The shelf up there is at two metres.' },
      { title: 'The ears', text: 'The ears can be folded, one at a time. When it pushes through thorns, it lays them back. When it hunts, they turn towards an insect before the head does.' },
      { title: 'Gum', text: 'In the dry months there are few insects. Then it lives on the gum that runs from acacia trees, and scrapes it off with its lower teeth.' },
    ],
    alike: ['tarsier', 'The other leaper. Its tail is thin, and its eyes do not move.'],
  },
  {
    id: 'slow-loris', name: 'Sunda slow loris', latin: 'Nycticebus coucang', group: 'Lorises', grams: 650, long: 30, where: 'Malay Peninsula, Sumatra',
    fits: { skin: 'fur', tail: 'stump', gait: 'creeps', size: 'heavy', home: 'asia' },
    lead: 'Moves as if the branch were asleep and must not wake up. And it is one of the very few mammals with a venomous bite.',
    parts: [
      { title: 'The bite', text: 'On the inside of its upper arm there is a gland. The loris licks it, and with spit it becomes a venom that makes wounds swell and heal badly. The mother licks her young with it before she goes out.', note: 'This is why the keeper wears long gloves, and why nobody strokes it.' },
      { title: 'The grip', text: 'Its hands can hold on for hours without going to sleep, because the blood vessels in arms and legs are split into many small ones. It has been seen hanging by its feet and eating with both hands.' },
      { title: 'Not a pet', text: 'Films of lorises that hold up their arms are not films of happy animals. Raised arms are how a loris brings its mouth to the gland. It is getting ready to bite.' },
    ],
    alike: ['slender-loris', 'Its thin cousin: the same way of walking, a quarter of the weight.'],
  },
  {
    id: 'slender-loris', name: 'Red slender loris', latin: 'Loris tardigradus', group: 'Lorises', grams: 150, long: 18, where: 'Sri Lanka',
    fits: { skin: 'fur', tail: 'stump', gait: 'creeps', size: 'light', home: 'asia' },
    lead: 'A pair of eyes on four pencils. It lives in the wet forests in the south-west of Sri Lanka and nowhere else.',
    parts: [
      { title: 'Four pencils', text: 'Arms and legs are about the same length and very thin. It climbs along the tops of the bushes, over twigs that would not carry anything heavier, and hardly a leaf moves.', note: 'It is quick when it wants to be. The name slow belongs to its cousin.' },
      { title: 'Ants, with care', text: 'It eats mostly insects, stinging ants among them. Before and after such a meal it has been seen washing its hands and face with its own urine, which may help against the stings.' },
      { title: 'Close together', text: 'The eyes stand so close that there is hardly room for the nose. Both look forward, and so it judges the distance to a beetle very well.' },
    ],
    alike: ['slow-loris', 'Rounder, heavier and slower. If it looks like a toy, it is the slow one.'],
  },
  {
    id: 'mouse-lemur', name: 'Grey mouse lemur', latin: 'Microcebus murinus', group: 'Lemurs', grams: 60, long: 12, where: 'Western Madagascar',
    fits: { skin: 'fur', tail: 'fat', gait: 'climbs', size: 'light', home: 'madagascar' },
    lead: 'One of the smallest primates there are. It would fit into a teacup, and it would not stay there.',
    parts: [
      { title: 'The larder', text: 'Before the dry season it eats as much as it can and puts the fat into its tail and hind legs. In the lean months it lives on that. In spring the tail is thin again.', note: 'Look at the tail and you know which month it is in Madagascar.' },
      { title: 'Saving', text: 'On cool days it lets its body get almost as cold as the air and stays like that for hours. That costs far less energy than keeping warm.' },
      { title: 'Alone, together', text: 'Each goes out hunting alone. In the morning the females come back to the same hole and sleep in one ball.' },
    ],
    alike: ['aye-aye', 'The other lemur in this house. You will not mix them up.'],
  },
  {
    id: 'potto', name: 'Potto', latin: 'Perodicticus potto', group: 'Lorises', grams: 1100, long: 34, where: 'West Africa',
    fits: { skin: 'fur', tail: 'stump', gait: 'creeps', size: 'heavy', home: 'africa' },
    lead: 'If you cannot find it, it is doing everything right. A potto that hears something stops, and it can stay stopped for hours.',
    parts: [
      { title: 'The shield', text: 'At the back of its neck the spines of the backbone stand up under thick skin. When it is attacked, a potto rolls its head in, turns the neck towards the enemy and pushes.', note: 'Our potto has been looked for by three classes of school children this week. It was behind the pipe.' },
      { title: 'Half a hand', text: 'The first finger is only a bump. What is left works like a pair of pliers, with the thumb far out to the side.' },
      { title: 'What others leave', text: 'It eats fruit, gum and insects that smell or taste so bad that no one else wants them. There is always enough of those.' },
    ],
    alike: ['slow-loris', 'The Asian relative. It has rings around the eyes, and the potto has none.'],
  },
  {
    id: 'gila-monster', name: 'Gila monster', latin: 'Heloderma suspectum', group: 'Lizards', grams: 600, long: 32, where: 'South-western USA, Sonora',
    fits: { skin: 'scales', tail: 'fat', gait: 'climbs', size: 'heavy', home: 'america' },
    lead: 'No monster, only heavy, slow and venomous. It spends more than nine tenths of its life under the ground.',
    parts: [
      { title: 'A few meals a year', text: 'It eats eggs and young animals from nests, and a great deal at once. What it does not need goes into the tail, and that can last for months.', note: 'Ours was fed two weeks ago. It has not finished thinking about it.' },
      { title: 'It chews', text: 'The venom comes from glands in the lower jaw and runs along grooves in the teeth. So it cannot inject, it has to hold on and chew. People survive it and never forget it.' },
      { title: 'When it is up', text: 'In spring you meet it by day. In the heat of summer it changes to warm nights, and that is why it lives in this house.' },
    ],
    alike: ['leopard-gecko', 'The other one with scales and a fat tail. It weighs a tenth and blinks.'],
  },
  {
    id: 'leopard-gecko', name: 'Leopard gecko', latin: 'Eublepharis macularius', group: 'Lizards', grams: 60, long: 13, where: 'Afghanistan, Pakistan, north-western India',
    fits: { skin: 'scales', tail: 'fat', gait: 'climbs', size: 'light', home: 'asia' },
    lead: 'A gecko that can close its eyes. Most geckos have no lids and clean their eyes with the tongue.',
    parts: [
      { title: 'The pupil', text: 'By day its pupil is a thin line with small notches. At night it opens into a wide circle. Some geckos of the night can tell colours apart in light where we see only grey.', note: 'Under our red lamp the pupil is wide open. It has no idea that the lamp is on.' },
      { title: 'Feet for walking', text: 'It has claws and no sticky pads. The famous walk across the ceiling is something for its relatives. This one lives among stones.' },
      { title: 'The tail', text: 'The thick tail is a store. If something bites it, the gecko lets it go and grows another, which is shorter and less pretty.' },
    ],
    alike: ['gila-monster', 'Ten times the weight, with skin like a string of beads.'],
  },
];
