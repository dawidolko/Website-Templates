/*
 * The news, in the order of their weight. `line` is the headline, `breath` one or two sentences, `text` the whole
 * story. A photo is the name of a file in src/images. All of it is made up.
 */
export interface Story { id: string; topic: string; line: string; breath: string; text: string[]; photo?: string; alt?: string }

export const stories: Story[] = [
  {
    id: 'heron', topic: 'River', photo: 'heron', alt: 'A heron on top of a power pole, seen against a pale sky',
    line: 'One heron switches off four villages',
    breath: 'The lights went out at 6:40 on Monday because a bird stretched its wings. The bird is well. Two freezers are not.',
    text: [
      'The pole stands behind the pumping station, and for a heron it is the best seat in the valley: high, dry, with a view of three ponds. On Monday morning the bird opened its wings before take-off and touched two wires at once.',
      'What followed was a bang that people heard in Upper Arle and four villages without power for two hours. The milking robots stopped, and so did the school bell, which some pupils took as an answer.',
      'The electricity company has now put a wooden perch above the wires, so that the heron can sit higher than before. It has already moved in. The engineer says he has never had a customer so quickly satisfied.',
    ],
  },
  {
    id: 'sheep', topic: 'Farm', photo: 'sheep', alt: 'A dense flock of sheep and goats walking along a road through green hills',
    line: 'Three hundred sheep open the bypass',
    breath: 'The ribbon was to be cut on Friday. On Wednesday night somebody left a gate open, and the first users went through at walking pace.',
    text: [
      'The new road around Lower Arle took four years to build and has room for nine thousand cars a day. The first to use it were three hundred sheep on their way to nobody knows where.',
      'They walked the full length, two and a half kilometres, in fifty minutes, keeping to the left. At the roundabout they hesitated and then took all exits. Two farmers, a dog and the road engineer needed the rest of the night to collect them.',
      'The official opening goes ahead as planned. The engineer asks for understanding if the surface is not quite as clean as in the brochure.',
    ],
  },
  {
    id: 'bridge', topic: 'Council', photo: 'bridge', alt: 'A long girder bridge fading into the fog above a wide river',
    line: 'The bridge will close on Tuesdays, and only on Tuesdays',
    breath: 'The painters need forty Tuesdays for one coat. The council had to choose between that and closing it for a whole summer.',
    text: [
      'It takes eleven tonnes of paint to cover the river bridge, and it takes dry steel. The council was offered two ways: close the bridge from June to August, or close it for one day a week until it is done.',
      'The vote went to Tuesdays, seven to four. On the other six days everything is as before, except for the smell. The ferry runs for free on painting days and takes bicycles, but no horses.',
      'The colour was not discussed. It will be the same grey. By the time the painters reach the far bank, the near one will be ready for the next coat.',
    ],
  },
  {
    id: 'bread', topic: 'Table', photo: 'bread', alt: 'Bread rolls with a crumbly crust, close together on a tray',
    line: 'The bakery that sells yesterday first',
    breath: 'Half price until nine, and only then does the fresh bread come out. The queue is longer than before.',
    text: [
      'For thirty years the bakery in Mill Lane threw away two sacks of rolls each evening. Now the shop opens at seven with nothing but yesterday’s bread, at half the price. The new batch comes to the counter at nine.',
      'The baker expected complaints. Instead there is a queue at ten to seven, mostly of people who know that rye tastes better on the second day.',
      'Since the change the bakery bakes less, sells more and starts an hour later. The baker says that this last point is the real news, and that we should put it in the headline. We have put it here.',
    ],
  },
  {
    id: 'clock', topic: 'Council',
    line: 'Town clock stays seven minutes fast',
    breath: 'It was going to be repaired. Then the bus company explained what would happen to the 7:42.',
    text: [
      'The clock on the weighhouse has been fast for as long as anybody can remember, and the whole town has learned to live with it. People leave home by the clock and reach the bus by the skin of their teeth.',
      'A clockmaker offered to put it right for the price of a lunch. The bus company did the sums and asked the council not to. If the clock were right, it said, forty people would miss the 7:42 every morning.',
      'The motion to repair was withdrawn. A small sign will tell visitors.',
    ],
  },
  {
    id: 'draw', topic: 'Sport',
    line: 'Arle United draw against Arle United',
    breath: 'The guests did not find the pitch, so the first team played the second. It ended two all and nobody shook hands.',
    text: [
      'At three o’clock there were ninety people around the pitch, sausages on the grill and no opponent. The bus of the visiting team had followed its navigation to the other Arle, two hundred kilometres north.',
      'So the first eleven played the second eleven. The second were two goals up at half-time, which will have consequences for next Sunday. The first came back with a penalty that is still being discussed.',
      'The league has counted the match as not played. The scorers would like it to be known that they disagree.',
    ],
  },
  {
    id: 'book', topic: 'Council',
    line: 'Library gets a book back after 52 years',
    breath: 'It lay under a floor in Weir Street. The fine would be €949, and the library has asked for a cake.',
    text: [
      'The new owners of a house in Weir Street lifted the kitchen floor and found a newspaper, a spoon and a handbook on keeping bees, due back in October 1974.',
      'At today’s rate of five cents a day the fine would come to 949 euros. The library has no wish to collect it from people who only wanted a new floor. A cake will do.',
      'The book is in good condition and has been lent again already. The new reader keeps bees and has promised to be on time.',
    ],
  },
  {
    id: 'fog', topic: 'River',
    line: 'Fog until eleven, then opinions differ',
    breath: 'The ferryman says sun. The weather service says cloud. The ferryman has been right five days out of seven.',
    text: [
      'The next days start the way October days start here: with a valley full of milk. Nobody argues about the mornings.',
      'About the afternoons there are two schools. The weather service expects a grey lid until Thursday. The ferryman looks at the smoke from the brickworks and promises sun from Tuesday on.',
      'We have kept a list for a week. It stands at five to three for the ferryman, because one day they were both right.',
    ],
  },
  {
    id: 'apple', topic: 'Farm',
    line: 'An apple that nobody can name',
    breath: 'It is small, red on one side and tastes of pear. Four experts have come, and they know four different names.',
    text: [
      'The tree stands behind the chapel in Upper Arle and is older than the wall around it. The apples are small, keep until March and taste a little of pear.',
      'Four people who know about apples have looked at it. They left four names and a certain coolness between them. A sample has gone to a laboratory.',
      'Until the answer comes, the village calls it the Chapel apple. If you want a cutting, bring a wet cloth and come on Saturday after ten.',
    ],
  },
  {
    id: 'letter', topic: 'Letters',
    line: 'Letter: please stop calling my shed iconic',
    breath: 'A reader from Lower Arle has counted the word eleven times in one tourist leaflet. She would like it back.',
    text: [
      'Dear editors, in the new leaflet for visitors I find the iconic bridge, the iconic weir, an iconic cheese and, on page four, my shed.',
      'My shed was built in 1988 from what was left of the garage. It holds a mower and some paint. People now stand in front of it and take pictures. One of them asked me what it means.',
      'It means that it was raining and I needed somewhere to put the mower. With kind regards, a reader from Weir Street.',
    ],
  },
];

export const words = (text: string) => text.split(/\s+/).filter(Boolean).length;
export const lengths = (story: Story) => {
  const line = words(story.line);
  const brief = line + words(story.breath);
  return { line, brief, full: brief + words(story.text.join(' ')) };
};
