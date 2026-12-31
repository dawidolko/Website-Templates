<script lang="ts">
  /* The start page: a slider over the months of building, the crane, the choices and the price of what stands. */
  import { area, at, draw, lengths, months, paid, price, progress, stageAt, stages, trees, view, type Roof } from '../lib/house';
  import { roofs, site, walls, widths } from '../site.config';

  let floors = $state(2);
  let width = $state(10);
  let roof = $state<Roof>('gable');
  let wall = $state('chalk');
  let month = $state(4.2);
  let playing = $state(false);
  let first = $state(new Date(2027, 2, 1));

  const house = $derived({ floors, width, roof, wall });
  const long = $derived(months(house));
  const now = $derived(Math.min(month, long));
  const shapes = $derived(draw(house, now));
  const stage = $derived(stageAt(house, now));
  const done = $derived(progress(house, now));
  const paint = $derived(walls.find((entry) => entry.id === wall)!);
  const money = (value: number) => site.currency + value.toLocaleString('en').replaceAll(',', ' ');
  const named = (offset: number, style: 'long' | 'short' = 'long') => new Date(first.getFullYear(), first.getMonth() + Math.floor(offset), 1).toLocaleDateString('en', { month: style, year: style === 'long' ? 'numeric' : undefined });
  const season = $derived(['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][(first.getMonth() + Math.floor(Math.min(now, long - 0.01))) % 12]);

  const box = $derived(view(house).split(' ').map(Number));
  const mast = $derived(at(-3, 1.5, 0));
  const crane = $derived(done[0] > 0.5 && done[4] < 1);
  const jib = $derived(at(-3, 1.5, floors * 3 + 6)[1]);
  const hook = $derived(at(width / 2 + Math.sin(now * 9) * width * 0.35, 4.5, 0)[0]);
  const drop = $derived(at(0, 0, 0.4 + done[2] * floors * 3)[1] - 30 + Math.cos(now * 14) * 26);

  $effect(() => {
    const today = new Date();
    first = new Date(today.getFullYear(), today.getMonth() + 2, 1);
  });
  $effect(() => {
    if (!playing) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(time) {
      month = Math.min(long, month + (time - last) / 900);
      last = time;
      if (month >= long) playing = false;
      else frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  });
  const play = () => {
    if (!playing && month >= long) month = 0;
    playing = !playing;
  };
  const jump = (index: number) => {
    playing = false;
    month = lengths(house).slice(0, index + 1).reduce((sum, length) => sum + length, 0) - (index === stages.length - 1 ? 0 : 0.35);
  };
</script>

<section class="year" data-season={season}>
  <div class="year__sky">
    <div class="wrap year__head">
      <h1>A house takes {long} months</h1>
      <p>Pull the slider and watch it grow.</p>
    </div>
    <div class="year__stage">
      <svg class="draw" viewBox={box.join(' ')} role="img" aria-label={`The house in month ${Math.ceil(now)}: ${stage === stages.length ? 'finished' : stages[stage].name}`} style={`--front:${paint.front};--side:${paint.side}`}>
        {#if crane}
          <g class="crane">
            <path d={`M${mast[0] - 9} ${mast[1]}V${jib}M${mast[0] + 9} ${mast[1]}V${jib}`} />
            <path class="crane__thin" d={Array.from({ length: Math.floor((mast[1] - jib) / 18) }, (_, index) => `M${mast[0] - 9} ${mast[1] - index * 18}l18 -18m0 18l-18 -18`).join('')} />
          </g>
        {/if}
        {#each shapes as shape}<polygon class={shape.kind} points={shape.points} />{/each}
        {#if crane}
          <g class="crane">
            <path d={`M${mast[0] - 80} ${jib}H${box[0] + box[2] - 60}M${mast[0] - 80} ${jib}L${mast[0]} ${jib - 38}L${box[0] + box[2] - 60} ${jib}M${mast[0]} ${jib}V${jib - 38}`} />
            <path class="crane__weight" d={`M${mast[0] - 82} ${jib}h34v26h-34z`} />
            <path class="crane__cable" d={`M${hook} ${jib}V${drop}`} />
            <path class="crane__load" d={`M${hook - 26} ${drop}h52v11h-52z`} />
          </g>
        {/if}
        {#if done[6] > 0}
          {#each trees(house) as [x, y, scale]}
            <g class="tree" transform={`translate(${at(x, y, 0).join(' ')}) scale(${scale * done[6]})`}><path d="M-3 0h6v-30h-6z" /><circle cy="-52" r="30" /><circle class="tree__lit" cx="-8" cy="-60" r="18" /></g>
          {/each}
        {/if}
      </svg>
      <div class="year__now" aria-live="polite">
        <h2>{stage === stages.length ? 'Here are the keys' : stages[stage].verb}</h2>
        <p>{stage === stages.length ? named(long) : named(now)}</p>
      </div>
    </div>
    <div class="wrap line">
      <button type="button" class="line__play" onclick={play} aria-label={playing ? 'Stop' : 'Build it'}><svg viewBox="0 0 24 24" aria-hidden="true">{#if playing}<path d="M6 4h4v16H6zM14 4h4v16h-4z" />{:else}<path d="M7 3.500v17L21 12z" />{/if}</svg></button>
      <div class="line__track">
        <input type="range" min="0" max={long} step="0.05" value={now} oninput={(event) => { playing = false; month = Number(event.currentTarget.value); }} aria-label="Month of building" aria-valuetext={`Month ${Math.ceil(now)}, ${stage === stages.length ? 'finished' : stages[stage].name}`} />
        <ol style={`grid-template-columns:${lengths(house).map((length) => `minmax(0, ${length}fr)`).join(' ')}`}>
          {#each stages as entry, index (entry.id)}<li><button type="button" class:is-done={done[index] === 1} class:is-now={stage === index} onclick={() => jump(index)}>{entry.name}</button></li>{/each}
        </ol>
      </div>
    </div>
  </div>

  <div class="wrap choose">
    <form onsubmit={(event) => event.preventDefault()}>
      <fieldset><legend>Floors</legend>{#each [1, 2, 3] as entry}<label class="pick"><input type="radio" name="floors" value={entry} bind:group={floors} /><span>{entry}</span></label>{/each}</fieldset>
      <fieldset><legend>Width</legend>{#each widths as entry}<label class="pick"><input type="radio" name="width" value={entry} bind:group={width} /><span>{entry} m</span></label>{/each}</fieldset>
      <fieldset><legend>Roof</legend>{#each roofs as entry (entry.id)}<label class="pick"><input type="radio" name="roof" value={entry.id} bind:group={roof} /><span>{entry.name}</span></label>{/each}<p>{roofs.find((entry) => entry.id === roof)?.text}</p></fieldset>
      <fieldset><legend>Plaster</legend>{#each walls as entry (entry.id)}<label class="pick"><input type="radio" name="wall" value={entry.id} bind:group={wall} /><span><i style={`background:${entry.front}`}></i>{entry.name}</span></label>{/each}</fieldset>
    </form>
    <div class="sum">
      <p class="sum__total"><span>{area(house)} m², ready in {named(long)}</span> <strong>{money(price(house))}</strong></p>
      <ul class="sum__bars" aria-label="Price by stage">
        {#each stages as entry, index (entry.id)}<li class:is-done={done[index] === 1} style={`flex-grow:${entry.share * 100}`}><span class="sr-only">{entry.name}: {money(Math.round(entry.share * price(house)))}{done[index] === 1 ? ', paid' : ''}</span></li>{/each}
      </ul>
      <p class="sum__paid" role="status">In month {Math.ceil(now)} you have paid <b>{money(paid(house, now))}</b>. We ask for money when a stage stands, not before.</p>
      <a class="btn" href={`contact.html?floors=${floors}&width=${width}&roof=${roof}&wall=${wall}`}>Build this one</a>
    </div>
  </div>
</section>
